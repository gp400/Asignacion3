# Asignacion_No._3

Proyecto de Node.js con TypeScript para capturar por consola un registro contable de activos fijos. El programa solicita los datos del activo, los movimientos contables y luego imprime un objeto `RegistroContable` con la estructura definida en `src/Models`.

## Requisitos

- Node.js
- npm

## Instalacion

Ejecuta este comando en la raiz del proyecto:

```bash
npm install
```

## Como usar el proyecto

Para ejecutar el proyecto directamente desde TypeScript:

```bash
npm run dev
```

El programa pedira los siguientes datos:

- Fecha del asiento en formato `dd/mm/yyyy`
- Nombre del activo fijo
- Categoria del activo fijo
- Fecha de adquisicion en formato `dd/mm/yyyy`
- Costo historico
- Depreciacion acumulada
- Valor en libros
- Vida util en meses
- Uno o mas movimientos contables

Para cada movimiento contable se debe ingresar:

- Cuenta contable
- Tipo de movimiento: `D` para debito o `C` para credito
- Monto
- Centro de costo
- Descripcion

Cuando el programa pregunte si desea ingresar otro movimiento, responde `s` para continuar o `n` para terminar.

## Compilar y ejecutar JavaScript

Para compilar el codigo TypeScript en la carpeta `dist`:

```bash
npm run build
```

Para ejecutar la version compilada:

```bash
npm start
```

## Estructura del JSON

El resultado del programa usa la interfaz `RegistroContable`. Un ejemplo valido de la estructura JSON es:

```json
{
  "empresa": {
    "rnc": "101-654112"
  },
  "asientoContable": {
    "idAsiento": "AF-2026-1716762600000",
    "fecha": "2026-05-26T00:00:00.000Z",
    "tipoAsiento": "ACTIVOS_FIJOS",
    "descripcion": "Registro de depreciacion mensual de Sierra Industrial",
    "moneda": "DOP",
    "activoFijo": {
      "codigoActivo": "AF-1716762600000",
      "nombreActivo": "Sierra Industrial",
      "categoria": "Maquinaria",
      "fechaAdquisicion": "2024-01-15T00:00:00.000Z",
      "costoHistorico": 850000,
      "depreciacionAcumulada": 125000,
      "valorLibros": 725000,
      "vidaUtilMeses": 120
    },
    "movimientos": [
      {
        "linea": 1,
        "cuentaContable": "6101-01",
        "tipoMovimiento": "D",
        "monto": 7083.33,
        "centroCosto": "PRODUCCION",
        "descripcion": "Depreciacion mensual de Sierra Industrial"
      },
      {
        "linea": 2,
        "cuentaContable": "1590-01",
        "tipoMovimiento": "C",
        "monto": 7083.33,
        "centroCosto": "PRODUCCION",
        "descripcion": "Registro de depreciacion acumulada de Sierra Industrial"
      }
    ],
    "totales": {
      "totalDebitos": 7083.33,
      "totalCreditos": 7083.33
    },
    "fechaGeneracion": "2026-05-26T14:30:00.000Z"
  }
}
```

## Notas sobre valores permitidos

- `tipoAsiento` actualmente debe ser `ACTIVOS_FIJOS`.
- `moneda` actualmente debe ser `DOP`.
- `tipoMovimiento` debe ser `D` para debito o `C` para credito.
- `totalDebitos` y `totalCreditos` se calculan sumando los movimientos segun su tipo.
