import type { Express, Request, Response } from "express";
import RegistrarUsuario from "../../core/usuario/model/service/RegistrarUsuario";

type RegistrarUsuarioBody = {
    nome: string;
    email: string;
    senha: string;
};

export default class RegistrarUsuarioController {
    constructor(
        servidor: Express,
        casoDeUso: RegistrarUsuario
    ) {
        servidor.post(
            "/usuarios",
            async (req: Request<object, object, RegistrarUsuarioBody>, res: Response) => {
                const { nome, email, senha } = req.body;

                try {
                    await casoDeUso.executar({ nome, email, senha });
                    res.status(201).json({ mensagem: "Usuario registrado com sucesso!" });
                } catch (error: any) {
                    res.status(400).json({ erro: error.message });
                }
            }
        );
    }
}
