-- 1. View all seeded products and current stock
SELECT id, name, price, stock
FROM products
ORDER BY id;

-- 2. View all placed orders (most recent first)
SELECT id, customer_email, product_id, quantity, total_amount
FROM orders
ORDER BY id DESC;

-- 3. Check total orders count
SELECT COUNT(*) AS total_orders
FROM orders;

-- 4. Verify total revenue per product
SELECT
    p.id,
    p.name,
    COALESCE(SUM(o.quantity), 0) AS total_units_sold,
    COALESCE(SUM(o.total_amount), 0) AS total_revenue
FROM products p
LEFT JOIN orders o ON p.id = o.product_id
GROUP BY p.id, p.name
ORDER BY p.id;

-- 5. Reset database to initial seeded state (if testing manually)
DELETE FROM orders;
UPDATE products
SET stock = CASE id
    WHEN 1 THEN 10
    WHEN 2 THEN 20
    WHEN 3 THEN 5
END
WHERE id IN (1, 2, 3);