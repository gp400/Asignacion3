import { TipoMovimiento } from "./TipoMovimiento";

export interface MovimientoContable {
  linea: number;
  cuentaContable: string;
  tipoMovimiento: TipoMovimiento;
  monto: number;
  centroCosto: string;
  descripcion: string;
}
