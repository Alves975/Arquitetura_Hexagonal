import TerminalUtil from "./util/TerminalUtil";
import corrida from "../core/fundamentos/corrida";
import Carro from "../core/fundamentos/Carro";
import Fusca from "../core/fundamentos/Fusca";
import Ferrari from "../core/fundamentos/Ferrari";
import { terminal } from "terminal-kit";

export default async function dip(): Promise<void> {
  TerminalUtil.titulo("DIP - Dependency Inversion Principle");

  const [tipo] = await TerminalUtil.selecionar("Tipo de carro", ["Fusca", "Ferrari"]);

  let carro: Carro;
  switch (tipo) {
    case 0:
      carro = new Fusca();
      break;
    default:
      carro = new Ferrari();
      break;
  }

  corrida(carro, terminal.red);
  await TerminalUtil.esperarEnter();
}
