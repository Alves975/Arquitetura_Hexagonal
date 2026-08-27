import { BcryptPasswordHasher } from "./adapters/security/BcryptPasswordHasher";
import { InMemoryUserRepository } from "./adapters/persistence/InMemoryUserRepository";
import { RegisterUser } from "./application/use-cases/RegisterUser";
import { createApp } from "./infrastructure/http/createApp";

const users = new InMemoryUserRepository();
const passwordHasher = new BcryptPasswordHasher();
const registerUser = new RegisterUser(users, passwordHasher);

export const app = createApp(registerUser);

if (require.main === module) {
  const port = Number(process.env.PORT ?? 4000);
  app.listen(port, () => {
    console.log(`API listening on port ${port}`);
  });
}
