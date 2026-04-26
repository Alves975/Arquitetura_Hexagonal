import TerminalUtil from "../util/TerminalUtil";
import menuFundamentos from "./menuFundamentos";
import menuUsuario from "./menuUsuario";
;

export default async function menuPrincipal() {
  TerminalUtil.titulo("Menu Principal");

  const [index] = await TerminalUtil.selecionar("Selecione uma opção:", [
    "1. Fundamentos da Arquitetura Hexagonal",
    "2. Menu Usuario",
    "3. Sair",
  ]);

  switch (index) {
    case 0:
        await menuFundamentos();
      break;
    case 1:
      await menuUsuario();
      break;
    case 2:
      process.exit(0);
  }
  await menuPrincipal();
}
