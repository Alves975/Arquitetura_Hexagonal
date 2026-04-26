import Erros from "../../../shared/Erros";
import Id from "../../../shared/Id";
import CasoDeUso from "../../../shared/CasoDeUso";
import Usuario from "../Usuario";
import ProvedorCriptografia from "./ProvedorCriptografia";
import RepositorioUsuario from "./RepositorioUsuario";

export default class RegistrarUsuario implements CasoDeUso<Usuario, void> {
  constructor(
    private repositorio: RepositorioUsuario,
    private readonly provedorCripto: ProvedorCriptografia
  ) {}

  async executar(usuario: Usuario): Promise<void> {
    const senhaCriptografada = this.provedorCripto.criptografar(usuario.senha);

    const usuarioExistente = await this.repositorio.buscarPorEmail(usuario.email);
    if (usuarioExistente) throw new Error(Erros.USUARIO_JA_EXISTE);

    const novoUsuario = new Usuario(
      Id.gerar(),
      usuario.nome,
      usuario.email,
      senhaCriptografada
    );

    await this.repositorio.inserir(novoUsuario);
  }
}
