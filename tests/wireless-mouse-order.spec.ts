import { test, expect } from "@playwright/test";

const db = require("../database");

// Describe the structure of a successful order response.
interface OrderResponse {
    message: string;
    order_id: number;
    product_id: number;
    quantity: number;
    total_amount: number;
}

// Reset test data before this test runs.
test.beforeEach(() => {
    db.prepare("DELETE FROM orders").run();

    db.prepare(`
        UPDATE products
        SET stock = CASE id
            WHEN 1 THEN 10
            WHEN 2 THEN 20
            WHEN 3 THEN 5
        END
        WHERE id IN (1, 2, 3)
    `).run();
});

test("TypeScript: customer can purchase wireless mice", async ({ request }) => {
    const response = await request.post("/orders", {
        data: {
            customer_email: "mouse@test.com",
            product_id: 2,
            quantity: 3
        }
    });

    expect(response.status()).toBe(201);

    const data: OrderResponse = await response.json();

    expect(data.message).toBe("Order created successfully");
    expect(data.product_id).toBe(2);
    expect(data.quantity).toBe(3);
    expect(data.total_amount).toBe(75);

    // Verify remaining stock.
    const product = db.prepare(
        "SELECT stock FROM products WHERE id = ?"
    ).get(2);

    expect(product.stock).toBe(17);

    // Verify the saved order.
    const order = db.prepare(`
        SELECT * FROM orders
        WHERE id = ?
    `).get(data.order_id);

    expect(order).toBeDefined();
    expect(order.product_id).toBe(2);
    expect(order.quantity).toBe(3);
    expect(order.total_amount).toBe(75);
});