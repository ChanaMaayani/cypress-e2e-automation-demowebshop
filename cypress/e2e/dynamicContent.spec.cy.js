describe("Dynamic Content Change - Cart Quantity Update", () => {

    it("Updates subtotal after changing quantity", () => {

        // --- 1: כניסה לאתר ---
        cy.visit("https://demowebshop.tricentis.com/");

        // --- 2: מעבר לקטגוריית Jewelry ---
        cy.contains("Jewelry").click();

        // --- 3: הוספת Flower Bracelet ---
        cy.get("input[onclick*='/addproducttocart/catalog/14/1/1']")
            .should('be.visible')
            .click();

        // --- המתנה להתראה ---
        cy.get(".bar-notification.success")
            .should("be.visible");

        // --- 4: פתיחת העגלה ---
        cy.get("a.ico-cart")
    .first()
    .click();


        // --- המתנה לטעינת subtotal ---
        cy.get("span.product-subtotal")
            .first()
            .should("be.visible");

        // --- צילום BEFORE ---
        cy.screenshot("before-cart-update");

        // --- subtotal לפני ---
        cy.get("span.product-subtotal")
            .first()
            .invoke("text")
            .then(beforeText => {

                const before = parseFloat(beforeText.replace("$", "").trim());
                expect(before).to.be.greaterThan(0);

                // --- 5: שינוי כמות ל־3 ---
                cy.get("input.qty-input").first()
                    .clear()
                    .type("3");

                cy.get("input[name='updatecart']").click();

                // --- 6: המתנה לשינוי subtotal ---
                cy.get("span.product-subtotal")
                    .first()
                    .invoke("text")
                    .should(afterText => {
                        const after = parseFloat(afterText.replace("$", "").trim());
                        expect(after).to.not.equal(before);
                    });

                // --- צילום AFTER ---
                cy.screenshot("after-cart-update");
            });
    });

});
