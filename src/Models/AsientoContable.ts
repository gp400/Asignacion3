import { ActivoFijo } from "./ActivoFijo";
import { Moneda } from "./Moneda";
import { MovimientoContable } from "./MovimientoContable";
import { TipoAsiento } from "./TipoAsiento";
import { TotalesAsiento } from "./TotalesAsiento";

export interface AsientoContable {
  idAsiento: string;
  fecha: Date;
  tipoAsiento: TipoAsiento;
  descripcion: string;
  moneda: Moneda;
  activoFijo: ActivoFijo;
  movimientos: MovimientoContable[];
  totales: TotalesAsiento;
  fechaGeneracion: Date;
}
