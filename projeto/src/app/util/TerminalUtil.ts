import {Terminal, terminal} from 'terminal-kit';

type LayoutMenu = "linha" | "coluna"

export default class TerminalUtil {

    static titulo(texto: string){
        terminal.clear()
        terminal.magenta(`${texto}\n`)
        terminal.magenta(`-`.repeat(texto.length)+`\n`)
    }

        static limpar(){
        terminal.clear()
    }


    static async confirmacao(texto: string): Promise<boolean>{
        terminal.yellow(`${texto}\n`)
        const resposta = await terminal.yesOrNo({
            yes: ["s", "S"],
            no: ["n", "N"],
            echoYes: "sim",
            echoNo: "nao",
        }).promise

        return resposta ?? false

    }

    static async menu(opcoes: string[], layout?: LayoutMenu): Promise<[number, string]>
    static async menu(texto: string, opcoes: string[], layout?: LayoutMenu): Promise<[number, string]>
    static async menu(arg1: string | string[], arg2?: string[] | LayoutMenu, arg3?: LayoutMenu): Promise<[number, string]> {
        const texto = typeof arg1 === "string" ? arg1 : undefined
        const opcoes = typeof arg1 === "string" ? arg2 : arg1
        const layout: LayoutMenu = typeof arg1 === "string"
            ? (arg3 ?? "coluna")
            : (typeof arg2 === "string" ? arg2 : "coluna")

        if (!opcoes || !Array.isArray(opcoes)) {
            throw new Error("TerminalUtil.menu: opcoes obrigatorias")
        }

        if (texto) {
            terminal.yellow(`${texto}\n`)
        }

        const resposta = layout === "linha"
            ? await terminal.singleLineMenu(opcoes).promise
            : await terminal.singleColumnMenu(opcoes).promise
        return [resposta.selectedIndex, resposta.selectedText]
    }

    static async selecionar(texto: string, opcoes: string[]): Promise<[number, string]>{
        terminal.yellow(`${texto}\n`)
        const resposta = await terminal.singleLineMenu(
            opcoes
        ).promise
        return [resposta.selectedIndex, resposta.selectedText]
    }

    static exibirChaveValor(chave: string, valor: string | number): void {
        terminal.yellow(chave).white(": ").green(String(valor)).white("\n")
    }

    static exibiChaveValor(chave: string, valor: string | number): void {
        this.exibirChaveValor(chave, valor)
    }

    static async esperarEnter(): Promise<void> {
        terminal.white('\nPressione Enter para continuar...')
        await terminal.inputField({echo: false}).promise
        terminal("\n")
    }

    static async campoRequerido(label: string = "", valorPadrao: string = ""): Promise<string> {
        terminal.yellow(`${label} `)
        const valor = await terminal.inputField({default: valorPadrao}).promise
        terminal("\n")
        if (valor) return valor
        return TerminalUtil.campoRequerido(label, valorPadrao)
    }

    static async sucesso(texto: string, novaLinha: boolean = true): Promise<void>{
        terminal.green(texto)
        if (novaLinha) {
            terminal.white("\n")
        }
    }
     static async erro(texto: string,novaLinha: boolean = true): Promise<void>{
        terminal.red(texto)
        if (novaLinha) {
            terminal.white("\n")
        }
    }

}
