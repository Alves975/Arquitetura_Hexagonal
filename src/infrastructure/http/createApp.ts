import express, { type NextFunction, type Request, type Response } from "express";

import type { RegisterUser } from "../../application/use-cases/RegisterUser";
import { DuplicateUserError } from "../../domain/errors/DuplicateUserError";

type RegisterUserBody = {
  name?: unknown;
  email?: unknown;
  password?: unknown;
};

function isValidBody(body: RegisterUserBody): body is {
  name: string;
  email: string;
  password: string;
} {
  return (
    typeof body.name === "string" &&
    body.name.trim().length >= 2 &&
    typeof body.email === "string" &&
    body.email.includes("@") &&
    typeof body.password === "string" &&
    body.password.length >= 8
  );
}

export function createApp(registerUser: RegisterUser) {
  const app = express();
  app.use(express.json());

  app.get("/health", (_request, response) => {
    response.status(200).json({ status: "ok" });
  });

  app.post(
    "/usuarios",
    async (request: Request<object, object, RegisterUserBody>, response: Response, next: NextFunction) => {
      try {
        if (!isValidBody(request.body)) {
          response.status(400).json({ error: "name, email and password are invalid" });
          return;
        }

        const user = await registerUser.execute(request.body);
        response.status(201).json(user);
      } catch (error) {
        next(error);
      }
    },
  );

  app.use((error: unknown, _request: Request, response: Response, _next: NextFunction) => {
    void _next;

    if (error instanceof DuplicateUserError) {
      response.status(409).json({ error: "email already registered" });
      return;
    }

    response.status(500).json({ error: "internal server error" });
  });

  return app;
}
