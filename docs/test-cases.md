# Manual Test Cases — Ecommerce QA Project

## Products & Order API (`GET /products`, `POST /orders`)

| ID | Scenario | Type | Input / Steps | Expected Result |
|----|----------|------|---------------|-----------------|
| TC-01 | Fetch all products | Positive | Send `GET /products` | `200 OK` with seeded products (`Laptop`, `Wireless Mouse`, `Keyboard`) matching `product.schema.json` |
| TC-02 | Valid order placement | Positive | `POST /orders` with valid email, `product_id: 1`, `quantity: 2` | `201 Created` matching `order-response.schema.json` (`total_amount: 1000`); stock drops from `10` to `8` in SQLite |
| TC-03 | Invalid customer email | Negative | `POST /orders` with malformed, empty, missing domain, spaces, `null`, or omitted `customer_email` | `400 Bad Request` — `"Invalid customer email"`; no order created and stock unchanged |
| TC-04 | Non-existent product | Negative | `POST /orders` with `product_id: 999` | `404 Not Found` — `"Product not found"`; no order created |
| TC-05 | Invalid quantity (zero, negative, or decimal) | Negative | `POST /orders` with `quantity: 0`, `-1`, `-5`, or `1.5` | `400 Bad Request` — `"Quantity must be a positive integer"`; no order created and stock unchanged |
| TC-06 | Quantity exceeds available stock | Negative / Edge | `POST /orders` with `product_id: 1` (`stock: 10`), `quantity: 11` | `400 Bad Request` — `"Requested quantity exceeds available stock"`; stock remains `10` |
| TC-07 | Consecutive orders exceeding remaining stock | Negative / Edge | Two `POST /orders` requests for `product_id: 1`, each with `quantity: 7` | First returns `201 Created` (stock becomes `3`); second returns `400 Bad Request` |
| TC-08 | Exact stock boundary purchase | Positive / Edge | `POST /orders` with `product_id: 1` (`stock: 10`), `quantity: 10` | `201 Created` (`total_amount: 5000`); stock drops to `0` |

## Order UI (`/`)

| ID | Scenario | Type | Input / Steps | Expected Result |
|----|----------|------|---------------|-----------------|
| TC-09 | Place valid Laptop order via UI | Positive | Enter valid email, quantity `2`, click **Place Order** | Result displays `"Order created successfully"` |
| TC-10 | Order beyond available stock via UI | Negative | Enter valid email, quantity `11`, click **Place Order** | Result displays `"Requested quantity exceeds available stock"` |