import dotenv from "dotenv";
import express from "express";

dotenv.config();

export function somar(a: number, b: number): number {
    return a + b;
}

const app = express();
const porta = Number(process.env.API_PORT ?? 4000);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

if (require.main === module) {
    app.listen(porta, () => {
        console.log(`API rodando na porta ${porta}`);
    });
}

export default app;
