import { randomUUID } from "crypto";

export default class Id {
    static gerar(): string {
        return randomUUID();
    }
}
