import bcrypt from "bcrypt";

import type { PasswordHasher } from "../../domain/ports/PasswordHasher";

export class BcryptPasswordHasher implements PasswordHasher {
  constructor(private readonly rounds = 10) {}

  async hash(plainText: string): Promise<string> {
    return bcrypt.hash(plainText, this.rounds);
  }
}
