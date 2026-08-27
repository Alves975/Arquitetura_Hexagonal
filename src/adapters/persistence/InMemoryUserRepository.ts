import type { UserRepository } from "../../domain/ports/UserRepository";
import type { User } from "../../domain/User";

export class InMemoryUserRepository implements UserRepository {
  private readonly users = new Map<string, User>();

  async findByEmail(email: string): Promise<User | null> {
    return this.users.get(email) ?? null;
  }

  async save(user: User): Promise<void> {
    this.users.set(user.email, user);
  }
}
