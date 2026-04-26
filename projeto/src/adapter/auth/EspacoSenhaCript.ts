import ProvedorCriptografia from "../../core/usuario/model/service/ProvedorCriptografia";

export default class EspacoSenhaCript implements ProvedorCriptografia {
  criptografar(senha: string): string {
    return senha.split("").join(" ");
  }
}
