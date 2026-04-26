import TerminalUtil from "../util/TerminalUtil";
import registrarUsuario from "../usuario/registrarUsuario";
;

export default async function menuUsuario() {
  TerminalUtil.titulo("Menu Usuario");

  const [index] = await TerminalUtil.selecionar("Selecione uma opção:", [
    "1. Registrar Usuario",
    "2. Sair",
  ]);

  switch (index) {
    case 0:
        await registrarUsuario();
      break;
    case 1:
      process.exit(0);
  }
  await menuUsuario();
}
