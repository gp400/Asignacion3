import { AsientoContable } from "./AsientoContable";
import { Empresa } from "./Empresa";

export interface RegistroContable {
  empresa: Empresa;
  asientoContable: AsientoContable;
}
