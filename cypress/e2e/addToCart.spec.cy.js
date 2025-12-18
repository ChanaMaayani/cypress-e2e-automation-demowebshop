/// <reference types="cypress" />

describe("Add to Cart – Full Flow", () => {

    it("Adds 3 products from 3 categories and validates the cart", () => {

        cy.visit("https://demowebshop.tricentis.com/");

        // ========== 1) BOOKS ========== 
        cy.contains("Books").click();
        cy.get(".product-item .product-title a").first().click();
        cy.get("input.qty-input").clear().type("2");
        cy.get("div.add-to-cart-panel input[value='Add to cart']").click();
        cy.get(".bar-notification.success").should("be.visible");
        cy.wait(1000);

        // ========== 2) JEWELRY ==========
        cy.contains("Jewelry").click();
        cy.wait(500);
        cy.get("input[onclick*='/addproducttocart/catalog/14/1/1']").click();
        cy.get(".bar-notification.success").should("be.visible");
        cy.wait(1000);

        // ========== 3) APPAREL ==========
        cy.contains("Apparel & Shoes").click();
        cy.wait(500);
        cy.get("input[onclick*='addproducttocart/catalog/40']").click();
        cy.get(".bar-notification.success").should("be.visible");
        cy.wait(1000);

        // ========== מעבר לעגלה ==========
        cy.get("li#topcartlink a.ico-cart").click();

        // חייב להיות לפחות 3 מוצרים
        cy.get(".product-subtotal").should("have.length.at.least", 3);


        // ============================================================
        // === בדיקות תוכן בעגלה — פשוט, נקי, בלי לסבך את הקוד שלך ===
        // ============================================================

        // בדיקת שמות המוצרים קיימים
        cy.get(".product-name").then(($names) => {
            expect($names.length).to.be.at.least(3);
        });

        // בדיקת הכמויות > 0
        cy.get("input.qty-input").each(($qty) => {
            expect(parseInt($qty.val())).to.be.greaterThan(0);
        });

        // בדיקת מחיר יחידה > 0
        cy.get(".product-unit-price").each(($price) => {
            const val = parseFloat($price.text().replace("$", ""));
            expect(val).to.be.greaterThan(0);
        });

        // בדיקת SubTotal = מחיר * כמות
        cy.get("tr.cart-item-row").each(($row) => {
            const unit = parseFloat($row.find(".product-unit-price").text().replace("$", ""));
            const qty = parseInt($row.find("input.qty-input").val());
            const subtotal = parseFloat($row.find(".product-subtotal").text().replace("$", ""));

            expect(subtotal).to.equal(unit * qty);
        });

        // בדיקת Total מופיע ויש בו ערך
        cy.get("td.cart-total-right .product-price")
            .invoke("text")
            .then((totalText) => {
                const total = parseFloat(totalText.replace("$", ""));
                expect(total).to.be.greaterThan(0);
            });

        // צילום לסיום
        cy.screenshot("cart-final");
    });
});
