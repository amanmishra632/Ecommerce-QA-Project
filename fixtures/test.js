const { test: base, expect } = require("@playwright/test");
const OrderPage = require("../pages/OrderPage");

const test = base.extend({
    orderPage: async ({ page }, use) => {
        const orderPage = new OrderPage(page);
        await use(orderPage);
    }
});

module.exports = { test, expect };