export interface HandbookExercise {
  /** Handbook chapter number this exercise belongs to, e.g. "7" or "9". */
  chapter: string;
  prompt: string;
  starterSql: string;
  /** The query used to check the student's answer — run fresh against the same live db. */
  referenceSql: string;
}

export const HANDBOOK_EXERCISES: HandbookExercise[] = [
  {
    chapter: '4',
    prompt: "List every product's name and price, cheapest first.",
    starterSql: '-- your query here\n',
    referenceSql: 'SELECT name, price FROM products ORDER BY price ASC;',
  },
  {
    chapter: '5',
    prompt: "Find every order whose status is 'pending'.",
    starterSql: '-- your query here\n',
    referenceSql: "SELECT id, user_id, total, status FROM orders WHERE status = 'pending';",
  },
  {
    chapter: '6',
    prompt: 'List every product together with the name of the seller who listed it.',
    starterSql: '-- your query here\n',
    referenceSql: 'SELECT p.name AS product, u.name AS seller FROM products p JOIN users u ON u.id = p.seller_id;',
  },
  {
    chapter: '7',
    prompt: "Insert a new buyer named 'Fajar Nugroho' with email 'fajar@mail.com'.",
    starterSql: '-- your query here\n',
    referenceSql: "SELECT name, email, role FROM users WHERE email = 'fajar@mail.com' AND role = 'buyer';",
  },
  {
    chapter: '8',
    prompt: 'Count how many orders each status has (pending, delivered, etc.), most common first.',
    starterSql: '-- your query here\n',
    referenceSql: 'SELECT status, COUNT(*) AS n FROM orders GROUP BY status ORDER BY n DESC;',
  },
  {
    chapter: '9',
    prompt: "List every order item together with the product name and the buyer's name who placed it.",
    starterSql: '-- your query here\n',
    referenceSql: `SELECT p.name AS product, u.name AS buyer, oi.quantity
FROM order_items oi
JOIN orders o ON o.id = oi.order_id
JOIN users u ON u.id = o.user_id
JOIN products p ON p.id = oi.product_id;`,
  },
  {
    chapter: '10',
    prompt: 'Using a subquery or CTE, find every product priced above the average price of all products.',
    starterSql: '-- your query here\n',
    referenceSql: 'SELECT name, price FROM products WHERE price > (SELECT AVG(price) FROM products);',
  },
];

export function findExercise(chapterNumber: string): HandbookExercise | undefined {
  return HANDBOOK_EXERCISES.find((e) => e.chapter === chapterNumber);
}
