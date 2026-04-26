import TerminalUtil from "../app/util/TerminalUtil";
import Ferrari from "../core/fundamentos/Ferrari";
import Fusca from "../core/fundamentos/Fusca";
import Carro from "../core/fundamentos/Carro";

export default async function polimorfismo(): Promise<void> {
    TerminalUtil.titulo("Polimorfismo")

    const [tipoCarro] = await TerminalUtil.selecionar("Selecione o tipo de carro:", [
        "Ferrari",
        "Fusca",
    ])

    const carro: Carro = tipoCarro === 0 ? new Ferrari() : new Fusca()

    while (true) {
        TerminalUtil.titulo("Polimorfismo")
        TerminalUtil.exibirChaveValor("Tipo", tipoCarro === 0 ? "Ferrari" : "Fusca")
        TerminalUtil.exibirChaveValor("Velocidade Maxima", `${carro.velocidadeMaxima} km/h`)
        TerminalUtil.exibirChaveValor("Velocidade Atual", `${carro.velocidadeAtual} km/h`)

        const [indice] = await TerminalUtil.selecionar("Qual opcao deseja realizar?", [
            "1. Acelerar",
            "2. Frear",
            "3. Sair"
        ])
        switch (indice) {
            case 0:
                carro.acelerar()
                break
            case 1:
                carro.frear()
                break
            case 2:
                return
        }
    }
}
