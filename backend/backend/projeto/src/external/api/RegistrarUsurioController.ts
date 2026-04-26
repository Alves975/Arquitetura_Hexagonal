import RegistrarUsuario from "@/core/usuario/model/service/RegistrarUsuario";
import { Express } from "express";

export default class RegistrarUsuarioController {
    constructor(
        private servidor: Express,
        private casoDeUso: RegistrarUsuario
    ) {
        servidor.post('/api/usuarios/registrar', async (req, reps) => {
            
        });
    }
}
