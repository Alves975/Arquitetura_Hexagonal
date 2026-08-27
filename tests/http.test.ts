import request from "supertest";
import { expect, test } from "vitest";

import { InMemoryUserRepository } from "../src/adapters/persistence/InMemoryUserRepository";
import { RegisterUser } from "../src/application/use-cases/RegisterUser";
import type { PasswordHasher } from "../src/domain/ports/PasswordHasher";
import { createApp } from "../src/infrastructure/http/createApp";

class FakePasswordHasher implements PasswordHasher {
  async hash(plainText: string): Promise<string> {
    return `hashed:${plainText}`;
  }
}

function makeApp() {
  const useCase = new RegisterUser(new InMemoryUserRepository(), new FakePasswordHasher());
  return createApp(useCase);
}

test("POST /usuarios registers a user", async () => {
  const response = await request(makeApp()).post("/usuarios").send({
    name: "Eduardo",
    email: "eduardo@example.com",
    password: "strong-password",
  });

  expect(response.status).toBe(201);
  expect(response.body).toMatchObject({ name: "Eduardo", email: "eduardo@example.com" });
  expect(response.body).not.toHaveProperty("passwordHash");
});

test("POST /usuarios validates input", async () => {
  const response = await request(makeApp()).post("/usuarios").send({
    name: "E",
    email: "invalid",
    password: "short",
  });

  expect(response.status).toBe(400);
});
