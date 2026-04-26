import TerminalUtil from "../util/TerminalUtil";
import RegistrarUsuario from "../../core/usuario/model/service/RegistrarUsuario";
import SenhaCripto from "../../adapter/auth/SenhaCripto";
import RepositorioUsuarioPg from "@/adapter/auth/db/RepositorioUsuarioPg";

export default async function registrarUsuario(): Promise<void> {
    TerminalUtil.titulo("Registrar Usuario");
    const { campoRequerido, sucesso, erro, esperarEnter } = TerminalUtil;
    const nome = await TerminalUtil.campoRequerido("\nDigite o nome do usuario:" );
    const email = await TerminalUtil.campoRequerido("\nDigite o email do usuario:");
    const senha = await TerminalUtil.campoRequerido("\nDigite a senha do usuario:");

    

    try {
        const usuario = { nome, email, senha };

        const repositorio = new RepositorioUsuarioPg();
        const provedorCripto = new SenhaCripto();
        const casoDeUso = new RegistrarUsuario(repositorio, provedorCripto);

        await casoDeUso.executar(usuario);
        sucesso("Usuario registrado com sucesso!");
    } catch (e: any) {
        erro(e.message);
    } finally {
         await esperarEnter();
    }


}
