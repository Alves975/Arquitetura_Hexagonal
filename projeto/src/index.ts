import dotenv from "dotenv";
import express from "express";
import fs from "fs";
import path from "path";
import RegistrarUsuarioController from "./adapter/api/RegistrarUsuarioController";
import SenhaCripto from "./adapter/auth/SenhaCripto";
import RepositorioUsuarioPg from "./adapter/auth/db/RepositorioUsuarioPg";
import RegistrarUsuario from "./core/usuario/model/service/RegistrarUsuario";

dotenv.config();

export function somar(a: number, b: number): number {
    return a + b;
}

function obterDiretorioPublico(): string {
    const candidatos = [
        path.resolve(process.cwd(), "public"),
        path.resolve(__dirname, "../public"),
        path.resolve(__dirname, "../../public"),
    ];

    return (
        candidatos.find((diretorio) =>
            fs.existsSync(path.join(diretorio, "index.html"))
        ) ?? candidatos[0]
    );
}

const app = express();
const porta = Number(process.env.API_PORT ?? 4000);
const diretorioPublico = obterDiretorioPublico();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(diretorioPublico));

const repositorioUsuario = new RepositorioUsuarioPg();
const provedorCripto = new SenhaCripto();
const casoDeUsoRegistrarUsuario = new RegistrarUsuario(repositorioUsuario, provedorCripto);

new RegistrarUsuarioController(app, casoDeUsoRegistrarUsuario);

app.get("/", (_req, res) => {
    res.sendFile(path.join(diretorioPublico, "index.html"));
});

if (require.main === module) {
    app.listen(porta, () => {
        console.log(`API rodando na porta ${porta}`);
    });
}

export default app;
