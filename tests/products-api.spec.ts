import { test, expect } from "@playwright/test";
const Ajv = require("ajv");
const productSchema = require("../schemas/product.schema.json");

const ajv = new Ajv();
const validateProduct = ajv.compile(productSchema);

interface Product {
  id: number;
  name: string;
  price: number;
  stock: number;
}

test("products API returns correct product data", async ({ request }) => {
  const response = await request.get("/products");

  expect(response.status()).toBe(200);

  const responseData: unknown = await response.json();

  expect(Array.isArray(responseData)).toBe(true);

  if (!Array.isArray(responseData)) {
    throw new Error("Expected the products API to return an array");
  }

  // Validate every product against the JSON schema
  for (const product of responseData) {
    const isValid = validateProduct(product);

    expect(isValid, JSON.stringify(validateProduct.errors, null, 2)).toBe(true);
  }

  // Treat the validated data as Product objects
  const products = responseData as Product[];
  // Verify all three products are returned
  expect(products).toHaveLength(3);

  // Verify the product IDs, regardless of response order
  expect(products.map((product) => product.id).sort((a, b) => a - b)).toEqual([
    1, 2, 3,
  ]);

  // Verify the two newly added products
  expect(products.find((product) => product.id === 2)?.name).toBe(
    "Wireless Mouse",
  );

  expect(products.find((product) => product.id === 3)?.name).toBe("Keyboard");

  // Continue checking the existing Laptop
  const laptop = products.find((product) => product.id === 1);

  expect(laptop).toBeDefined();

  if (laptop) {
    expect(laptop.name).toBe("Laptop");
    expect(laptop.price).toBe(500);
    expect(laptop.stock).toBeGreaterThanOrEqual(0);
  }
});
