export {};

class DatabaseConnection {
  private static counter = 0;
  private readonly connectionId: number;

  constructor() {
    DatabaseConnection.counter += 1;
    this.connectionId = DatabaseConnection.counter;
    console.log(`[DB] open connection #${this.connectionId}`);
  }

  public query(sql: string): void {
    console.log(`[DB#${this.connectionId}] ${sql}`);
  }
}

class UserRepository {
  private readonly db = new DatabaseConnection();

  public findUserById(id: number): void {
    this.db.query(`SELECT * FROM users WHERE id = ${id}`);
  }
}

class ProductRepository {
  private readonly db = new DatabaseConnection();

  public findProductById(id: number): void {
    this.db.query(`SELECT * FROM products WHERE id = ${id}`);
  }
}

function main() {
  const users = new UserRepository();
  const products = new ProductRepository();

  users.findUserById(1);
  products.findProductById(10);

  console.log(
    "\nTODO: 將 DatabaseConnection 改成 Singleton，確保只有一條連線。\n",
  );
}

main();
