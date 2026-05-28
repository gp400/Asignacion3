import * as readline from "node:readline";
import { mkdir, writeFile } from 'node:fs/promises';
import { stdin as input, stdout as output } from "node:process";
import { Moneda, MovimientoContable, RegistroContable, TipoAsiento, TipoMovimiento } from "./Models";
import validator from 'validator';

const rl = readline.createInterface({ input, output });

const rnc: string = "101-654112";
const tipoAsiento: TipoAsiento = "ACTIVOS_FIJOS";
const descripcion: string = "Registro de depreciación mensual de Sierra Industrial";
const moneda: Moneda = "DOP";
const code: string = new Date().getTime().toString(); // Pendiente de generar
const idAsiento: string = `AF-2026-${code}`;
const codigoActivo: string = `AF-${code}`;

enum Validacion {
    String,
    Number,
    Date,
    Email,
    Boolean,
    TipoMovimiento
}

enum BooleanEnum {
    S,
    N
}

function parseDate(dateString: string): Date {
    const [day, month, year] = dateString.split('/').map(Number);

    return new Date(year ?? 0, (month ?? 0) - 1, day);
}

async function ask(question: string, type: Validacion): Promise<string> {
    return new Promise(async (resolve) => {
        rl.question(question, async (answer: string) => {
            let isValid: boolean = true;
            switch (type) {
                case Validacion.String:
                    isValid = !!answer.trim();
                    break;
                case Validacion.Number:
                    isValid = !isNaN(Number(answer)) && Number(answer) > 0;
                    break;
                case Validacion.Date:
                    isValid = isValidDate(parseDate(answer));
                    break;
                case Validacion.Email:
                    isValid = answer.trim() == "" || validator.isEmail(answer);
                    break;
                case Validacion.Boolean:
                    answer = answer.toUpperCase();
                    isValid = Object.values(BooleanEnum).includes(answer as unknown as BooleanEnum);
                    break;
                case Validacion.TipoMovimiento:
                    answer = answer.toUpperCase();
                    isValid = Object.values(TipoMovimiento).includes(answer as TipoMovimiento);
                    break;
            }
            if (isValid) {
                resolve(answer)
            } else {
                resolve(await ask(question, type))
            }
        });
    });
}

async function createFile(payload: RegistroContable): Promise<void> {
    try {

        console.log("Generando archivo...")

        await mkdir('./archivos', { recursive: true });

        await writeFile(`archivos/ActivoFIjo.json`, JSON.stringify(payload));

        console.log("Archivo generado")
    } catch (error) {
        console.error('Error creando el archivo:', error);
    }
}

function isValidDate(date: Date): boolean {
    return !isNaN(date.getTime());
}

async function main(): Promise<void> {
  const fecha: Date = parseDate(await ask("Fecha de pago (dd/mm/yyyy): ", Validacion.Date))
  const nombreActivo: string = await ask("Nombre del activo fijo: ", Validacion.String)
  const categoria: string = await ask("Categoría del activo fijo: ", Validacion.String)
  const fechaAdquisicion: Date = parseDate(await ask("Fecha de adquisición (dd/mm/yyyy): ", Validacion.Date))
  const costoHistorico: number = Number(await ask("Costo histórico: ", Validacion.Number))
  const depreciacionAcumulada: number = Number(await ask("Depreciación acumulada: ", Validacion.Number))
  const valorLibros: number = Number(await ask("Valor en libros: ", Validacion.Number))
  const vidaUtilMeses: number = Number(await ask("Vida útil (meses): ", Validacion.Number))
  const movimientos: MovimientoContable[] = [];

  let activo = true;

  console.log("\nIngrese los movimientos contables\n")

  while (activo) {
    const cuentaContable: string = await ask("Cuenta contable: ", Validacion.String)
    const tipoMovimiento: TipoMovimiento = await ask("Tipo de movimiento (Debito - D / Credito - C): ", Validacion.TipoMovimiento) as TipoMovimiento;
    const monto: number = Number(await ask("Monto: ", Validacion.Number))
    const centroCosto: string = await ask("Centro de costo: ", Validacion.String)
    const descripcion: string = await ask("Descripción: ", Validacion.String)

    movimientos.push({
      linea: movimientos.length + 1,
      cuentaContable,
      tipoMovimiento,
      monto,
      centroCosto,
      descripcion
    });

    const continuar: string = await ask("¿Desea ingresar otro movimiento? (s/n): ", Validacion.Boolean)
    activo = continuar.toLowerCase() === "s";
  }

  const totalDebitos = movimientos.reduce((sum, current) => current.tipoMovimiento === TipoMovimiento.DEBITO ? sum + current.monto : sum, 0);
  const totalCreditos = movimientos.reduce((sum, current) => current.tipoMovimiento === TipoMovimiento.CREDITO ? sum + current.monto : sum, 0);
  const fechaGeneracion = new Date()

  const registroContable: RegistroContable = {
    empresa: {
      rnc: rnc,
    },
    asientoContable: {
      idAsiento,
      fecha,
      tipoAsiento, 
      descripcion,
      moneda,
      activoFijo: {
        codigoActivo, 
        nombreActivo,
        categoria,
        fechaAdquisicion,
        costoHistorico,
        depreciacionAcumulada,
        valorLibros,
        vidaUtilMeses,
      },
      movimientos,
      totales: {
        totalDebitos,
        totalCreditos,
      },
      fechaGeneracion
    },
  };

  await createFile(registroContable);

  rl.close();
}

main();
