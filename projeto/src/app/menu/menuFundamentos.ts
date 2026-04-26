import TerminalUtil from "../util/TerminalUtil";
import polimorfismo from "../../fundamentos/polimorfirmos";
import dip from "../dip";


export default async function menuFundamentos(): Promise<void> {
    while (true) {
        TerminalUtil.titulo("Fundamentos da Arquitetura Hexagonal")

        const [indice] = await TerminalUtil.selecionar("Selecione uma opção:", [
            '1. Polimorfismo',
            '2. DIP - Dependency Inversion Principle',
            'Voltar'
        ])

        switch (indice) {
            case 0:
                await polimorfismo()
            case 1:
                await dip()
            default:
                return
        }
    }

}
