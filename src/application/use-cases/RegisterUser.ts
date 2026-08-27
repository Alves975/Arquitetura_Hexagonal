import { randomUUID } from "node:crypto";

import { DuplicateUserError } from "../../domain/errors/DuplicateUserError";
import type { PasswordHasher } from "../../domain/ports/PasswordHasher";
import type { UserRepository } from "../../domain/ports/UserRepository";
import type { User } from "../../domain/User";

export type RegisterUserInput = Readonly<{
  name: string;
  email: string;
  password: string;
}>;

export type RegisteredUser = Readonly<Pick<User, "id" | "name" | "email">>;

export class RegisterUser {
  constructor(
    private readonly users: UserRepository,
    private readonly passwordHasher: PasswordHasher,
  ) {}

  async execute(input: RegisterUserInput): Promise<RegisteredUser> {
    const email = input.email.trim().toLowerCase();
    const existingUser = await this.users.findByEmail(email);

    if (existingUser) {
      throw new DuplicateUserError(email);
    }

    const user: User = {
      id: randomUUID(),
      name: input.name.trim(),
      email,
      passwordHash: await this.passwordHasher.hash(input.password),
    };

    await this.users.save(user);

    return { id: user.id, name: user.name, email: user.email };
  }
}
