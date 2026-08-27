import { describe, expect, test } from "vitest";

import { InMemoryUserRepository } from "../src/adapters/persistence/InMemoryUserRepository";
import { RegisterUser } from "../src/application/use-cases/RegisterUser";
import { DuplicateUserError } from "../src/domain/errors/DuplicateUserError";
import type { PasswordHasher } from "../src/domain/ports/PasswordHasher";

class FakePasswordHasher implements PasswordHasher {
  async hash(plainText: string): Promise<string> {
    return `hashed:${plainText}`;
  }
}

describe("RegisterUser", () => {
  test("stores a normalized user without exposing the password hash", async () => {
    const repository = new InMemoryUserRepository();
    const useCase = new RegisterUser(repository, new FakePasswordHasher());

    const result = await useCase.execute({
      name: "Eduardo",
      email: " EDUARDO@EXAMPLE.COM ",
      password: "strong-password",
    });

    expect(result).toMatchObject({ name: "Eduardo", email: "eduardo@example.com" });
    expect(result).not.toHaveProperty("passwordHash");
    await expect(repository.findByEmail("eduardo@example.com")).resolves.toMatchObject({
      passwordHash: "hashed:strong-password",
    });
  });

  test("rejects a duplicate email", async () => {
    const useCase = new RegisterUser(new InMemoryUserRepository(), new FakePasswordHasher());
    const input = { name: "Eduardo", email: "eduardo@example.com", password: "strong-password" };

    await useCase.execute(input);

    await expect(useCase.execute(input)).rejects.toBeInstanceOf(DuplicateUserError);
  });
});
