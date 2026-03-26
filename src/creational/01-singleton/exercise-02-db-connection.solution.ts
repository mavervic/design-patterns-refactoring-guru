export {};

class DatabaseConnection {
  private static instance: DatabaseConnection | null = null;
  private static counter = 0;

  private readonly connectionId: number;

  private constructor() {
    DatabaseConnection.counter += 1;
    this.connectionId = DatabaseConnection.counter;
    console.log(`[DB] open connection #${this.connectionId}`);
  }

  public static getInstance(): DatabaseConnection {
    if (DatabaseConnection.instance === null) {
      DatabaseConnection.instance = new DatabaseConnection();
    }

    return DatabaseConnection.instance;
  }

  public query(sql: string): void {
    console.log(`[DB#${this.connectionId}] ${sql}`);
  }
}

class UserRepository {
  private readonly db = DatabaseConnection.getInstance();

  public findUserById(id: number): void {
    this.db.query(`SELECT * FROM users WHERE id = ${id}`);
  }
}

class ProductRepository {
  private readonly db = DatabaseConnection.getInstance();

  public findProductById(id: number): void {
    this.db.query(`SELECT * FROM products WHERE id = ${id}`);
  }
}

function main() {
  const users = new UserRepository();
  const products = new ProductRepository();

  users.findUserById(1);
  products.findProductById(10);
}

main();
