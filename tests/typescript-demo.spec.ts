import { test, expect } from "@playwright/test";

test("TypeScript validates a quantity", () => {
   const quantity: number = 2;

    expect(quantity).toBe(2);
});