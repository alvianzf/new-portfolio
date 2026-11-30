// RevoShop practice schema — the same schema the RevoShop Database
// Handbook teaches (Appendix B's "checkpoint" script), reproduced here
// clean for the in-browser practice sandbox. Everything lives in memory
// and evaporates when the tab closes.

export const REVOSHOP_SEED_SQL = `
CREATE TABLE users (
  id         uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name       varchar(100) NOT NULL,
  email      varchar(255) NOT NULL UNIQUE,
  role       varchar(20),
  created_at timestamp DEFAULT now(),
  CONSTRAINT user_valid_role CHECK (role IN ('buyer','seller'))
);

CREATE TABLE categories (
  id   uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name varchar(100) NOT NULL UNIQUE
);

CREATE TABLE products (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  seller_id   uuid NOT NULL,
  category_id uuid,
  name        varchar(255) NOT NULL,
  price       numeric NOT NULL,
  stock       integer,
  CONSTRAINT product_price_positive    CHECK (price > 0),
  CONSTRAINT product_stock_non_negative CHECK (stock >= 0),
  CONSTRAINT fk_products_seller   FOREIGN KEY (seller_id)   REFERENCES users(id)      ON DELETE RESTRICT,
  CONSTRAINT fk_products_category FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE SET NULL
);

CREATE TABLE orders (
  id         uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id    uuid NOT NULL,
  total      numeric NOT NULL,
  status     varchar(20),
  ordered_at timestamp DEFAULT now(),
  CONSTRAINT order_valid_status        CHECK (status IN ('pending','paid','shipped','delivered','cancelled')),
  CONSTRAINT order_total_non_negative  CHECK (total >= 0),
  CONSTRAINT fk_orders_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE RESTRICT
);

CREATE TABLE order_items (
  id         serial PRIMARY KEY,
  order_id   uuid NOT NULL,
  product_id uuid NOT NULL,
  quantity   integer NOT NULL,
  unit_price numeric NOT NULL,
  CONSTRAINT order_item_quantity_positive  CHECK (quantity > 0),
  CONSTRAINT order_item_price_non_negative CHECK (unit_price >= 0),
  CONSTRAINT order_items_order_product_key UNIQUE (order_id, product_id),
  CONSTRAINT fk_order_items_order   FOREIGN KEY (order_id)   REFERENCES orders(id)   ON DELETE CASCADE,
  CONSTRAINT fk_order_items_product FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE RESTRICT
);

CREATE TABLE user_profiles (
  id      uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL UNIQUE,
  phone   varchar(20),
  address text,
  CONSTRAINT fk_user_profiles_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE product_reviews (
  id         uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id uuid NOT NULL,
  user_id    uuid,
  rating     smallint NOT NULL CHECK (rating BETWEEN 1 AND 5),
  comment    text,
  created_at timestamp DEFAULT now(),
  CONSTRAINT fk_reviews_product FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
  CONSTRAINT fk_reviews_user    FOREIGN KEY (user_id)    REFERENCES users(id)    ON DELETE SET NULL
);

CREATE TABLE price_history (
  id         serial PRIMARY KEY,
  product_id uuid NOT NULL,
  old_price  numeric NOT NULL,
  new_price  numeric NOT NULL,
  changed_at timestamp NOT NULL DEFAULT now()
);

CREATE INDEX idx_products_seller    ON products(seller_id);
CREATE INDEX idx_products_category  ON products(category_id);
CREATE INDEX idx_orders_user        ON orders(user_id);
CREATE INDEX idx_order_items_product ON order_items(product_id);

-- the three triggers the handbook builds in the Triggers chapter
CREATE OR REPLACE FUNCTION log_price_change() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  INSERT INTO price_history (product_id, old_price, new_price) VALUES (OLD.id, OLD.price, NEW.price);
  RETURN NEW;
END;
$$;
CREATE TRIGGER trg_products_price_audit AFTER UPDATE OF price ON products
FOR EACH ROW WHEN (OLD.price IS DISTINCT FROM NEW.price) EXECUTE FUNCTION log_price_change();

CREATE OR REPLACE FUNCTION prepare_order_item() RETURNS trigger LANGUAGE plpgsql AS $$
DECLARE v_price numeric; v_stock integer;
BEGIN
  SELECT price, stock INTO v_price, v_stock FROM products WHERE id = NEW.product_id;
  IF v_stock IS NULL OR v_stock < NEW.quantity THEN
    RAISE EXCEPTION 'Not enough stock: % left, % requested', COALESCE(v_stock, 0), NEW.quantity;
  END IF;
  NEW.unit_price := v_price;
  RETURN NEW;
END;
$$;
CREATE TRIGGER trg_order_items_prepare BEFORE INSERT ON order_items
FOR EACH ROW EXECUTE FUNCTION prepare_order_item();

CREATE OR REPLACE FUNCTION after_order_item() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  UPDATE products SET stock = stock - NEW.quantity WHERE id = NEW.product_id;
  UPDATE orders
  SET total = (SELECT COALESCE(SUM(quantity * unit_price), 0) FROM order_items WHERE order_id = NEW.order_id)
  WHERE id = NEW.order_id;
  RETURN NULL;
END;
$$;
CREATE TRIGGER trg_order_items_after AFTER INSERT ON order_items
FOR EACH ROW EXECUTE FUNCTION after_order_item();

-- data
INSERT INTO categories (name) VALUES ('Fashion'), ('Bags'), ('Electronics');

INSERT INTO users (name, email, role) VALUES
  ('Budi Santoso', 'budi@mail.com', 'seller'),
  ('Rina Wijaya',  'rina@mail.com', 'seller'),
  ('Siti Aminah',  'siti@mail.com', 'buyer'),
  ('Ahmad Fauzi',  'ahmad@mail.com', 'buyer'),
  ('Citra Lestari','citra@mail.com', 'buyer'),
  ('Dimas Pratama','dimas@mail.com', 'buyer'),
  ('Eka Putri',    'eka@mail.com', 'buyer');

INSERT INTO products (seller_id, category_id, name, price, stock) VALUES
  ((SELECT id FROM users WHERE email = 'budi@mail.com'), (SELECT id FROM categories WHERE name = 'Fashion'), 'Nike Air Shoes', 920000, 48),
  ((SELECT id FROM users WHERE email = 'budi@mail.com'), (SELECT id FROM categories WHERE name = 'Fashion'), 'Plain T-Shirt', 75000, 247),
  ((SELECT id FROM users WHERE email = 'budi@mail.com'), (SELECT id FROM categories WHERE name = 'Fashion'), 'Hoodie Jacket', 180000, 120),
  ((SELECT id FROM users WHERE email = 'rina@mail.com'), (SELECT id FROM categories WHERE name = 'Bags'), 'Laptop Backpack', 320000, 25),
  ((SELECT id FROM users WHERE email = 'rina@mail.com'), (SELECT id FROM categories WHERE name = 'Fashion'), 'Baseball Cap', 120000, 150),
  ((SELECT id FROM users WHERE email = 'rina@mail.com'), (SELECT id FROM categories WHERE name = 'Electronics'), 'Wireless Earbuds', 250000, 80);

INSERT INTO user_profiles (user_id, phone, address) VALUES
  ((SELECT id FROM users WHERE email = 'siti@mail.com'), '0812-1111-2222', 'Jl. Melati 5, Bandung');

-- orders + order_items: the BEFORE/AFTER triggers fill unit_price, stock and totals
DO $$
DECLARE o1 uuid; o2 uuid; o3 uuid; o4 uuid; o5 uuid; o6 uuid; o7 uuid;
BEGIN
  INSERT INTO orders (user_id, total, status) VALUES ((SELECT id FROM users WHERE email='siti@mail.com'), 0, 'delivered') RETURNING id INTO o1;
  INSERT INTO orders (user_id, total, status) VALUES ((SELECT id FROM users WHERE email='ahmad@mail.com'), 0, 'pending') RETURNING id INTO o2;
  INSERT INTO orders (user_id, total, status) VALUES ((SELECT id FROM users WHERE email='ahmad@mail.com'), 0, 'pending') RETURNING id INTO o3;
  INSERT INTO orders (user_id, total, status) VALUES ((SELECT id FROM users WHERE email='siti@mail.com'), 0, 'delivered') RETURNING id INTO o4;
  INSERT INTO orders (user_id, total, status) VALUES ((SELECT id FROM users WHERE email='citra@mail.com'), 0, 'delivered') RETURNING id INTO o5;
  INSERT INTO orders (user_id, total, status) VALUES ((SELECT id FROM users WHERE email='citra@mail.com'), 0, 'pending') RETURNING id INTO o6;
  INSERT INTO orders (user_id, total, status) VALUES ((SELECT id FROM users WHERE email='eka@mail.com'), 0, 'delivered') RETURNING id INTO o7;

  INSERT INTO order_items (order_id, product_id, quantity) VALUES
    (o1, (SELECT id FROM products WHERE name = 'Nike Air Shoes'), 1),
    (o1, (SELECT id FROM products WHERE name = 'Plain T-Shirt'), 1),
    (o2, (SELECT id FROM products WHERE name = 'Baseball Cap'), 2),
    (o3, (SELECT id FROM products WHERE name = 'Nike Air Shoes'), 2),
    (o3, (SELECT id FROM products WHERE name = 'Plain T-Shirt'), 3),
    (o4, (SELECT id FROM products WHERE name = 'Hoodie Jacket'), 1),
    (o5, (SELECT id FROM products WHERE name = 'Hoodie Jacket'), 1),
    (o5, (SELECT id FROM products WHERE name = 'Plain T-Shirt'), 2),
    (o6, (SELECT id FROM products WHERE name = 'Laptop Backpack'), 1),
    (o7, (SELECT id FROM products WHERE name = 'Baseball Cap'), 1),
    (o7, (SELECT id FROM products WHERE name = 'Plain T-Shirt'), 1);

  UPDATE orders SET ordered_at = '2026-10-03 10:15' WHERE id = o1;
  UPDATE orders SET ordered_at = '2026-10-18 14:40' WHERE id = o4;
  UPDATE orders SET ordered_at = '2026-11-02 09:05' WHERE id = o2;
  UPDATE orders SET ordered_at = '2026-11-09 20:30' WHERE id = o5;
  UPDATE orders SET ordered_at = '2026-11-15 11:20' WHERE id = o7;
  UPDATE orders SET ordered_at = '2026-11-20 16:55' WHERE id = o6;
  UPDATE orders SET ordered_at = '2026-11-24 08:10' WHERE id = o3;
END $$;

INSERT INTO product_reviews (product_id, user_id, rating, comment) VALUES
  ((SELECT id FROM products WHERE name = 'Nike Air Shoes'), (SELECT id FROM users WHERE email = 'siti@mail.com'), 5, 'Very comfortable'),
  ((SELECT id FROM products WHERE name = 'Baseball Cap'), NULL, 4, 'Pretty good');
`;

export const REVOSHOP_EXAMPLE_QUERIES: { label: string; sql: string }[] = [
  { label: 'All products with their category', sql: "SELECT p.name, p.price, c.name AS category\nFROM products p\nLEFT JOIN categories c ON c.id = p.category_id\nORDER BY p.name;" },
  { label: 'Total spent per user', sql: "SELECT u.name, SUM(o.total) AS spent\nFROM users u\nJOIN orders o ON o.user_id = u.id\nGROUP BY u.id, u.name\nORDER BY spent DESC;" },
  { label: 'Products never ordered', sql: "SELECT p.name\nFROM products p\nLEFT JOIN order_items oi ON oi.product_id = p.id\nWHERE oi.id IS NULL;" },
];
