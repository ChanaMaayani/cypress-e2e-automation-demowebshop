describe('Registration Form Tests - DemoWebShop', () => {

    // פונקציה ליצירת אימייל רנדומלי
    function generateEmail() {
        return "hani" + Date.now() + "@test.com";
    }

    beforeEach(() => {
        cy.visit("https://demowebshop.tricentis.com/register");
    });

    // 1️⃣ רישום תקין
    it('Valid Registration', () => {
        const email = generateEmail();

        cy.get('#gender-male').click();
        cy.get('#FirstName').type('Chani');
        cy.get('#LastName').type('Cohen');
        cy.get('#Email').type(email);
        cy.get('#Password').type('123456');
        cy.get('#ConfirmPassword').type('123456');
        cy.get('#register-button').click();

        cy.get('.result')
            .should('be.visible')
            .and('contain', 'Your registration completed');

    });

    // 2️⃣ רישום כפול
    it('Duplicate Email Registration', () => {
        const email = generateEmail();

        // הרשמה ראשונה
        cy.get('#gender-male').click();
        cy.get('#FirstName').type('Chani');
        cy.get('#LastName').type('Cohen');
        cy.get('#Email').type(email);
        cy.get('#Password').type('123456');
        cy.get('#ConfirmPassword').type('123456');
        cy.get('#register-button').click();

        cy.get('.result')
           cy.get('.result').should('contain', 'Your registration completed');


        // ניסיון שני עם אותו האימייל
        cy.visit("https://demowebshop.tricentis.com/register");

        cy.get('#FirstName').type('Chani');
        cy.get('#LastName').type('Cohen');
        cy.get('#Email').type(email);
        cy.get('#Password').type('123456');
        cy.get('#ConfirmPassword').type('123456');
        cy.get('#register-button').click();

        cy.get('.validation-summary-errors li')
            .should('contain', 'The specified email already exists');
            
    });

    // 3️⃣ סיסמאות לא תואמות
    it('Password Mismatch', () => {
        cy.get('#FirstName').type('Chani');
        cy.get('#LastName').type('Cohen');
        cy.get('#Email').type(generateEmail());
        cy.get('#Password').type('123456');
        cy.get('#ConfirmPassword').type('111111');
        cy.get('#register-button').click();

        cy.get('span.field-validation-error > span')
            .should('contain', 'The password and confirmation password do not match');
    });

    // 4️⃣ אימייל לא תקין
    it('Invalid Email', () => {
        cy.get('#FirstName').type('Chani');
        cy.get('#LastName').type('Cohen');
        cy.get('#Email').type('invalidemail');
        cy.get('#Password').type('123456');
        cy.get('#ConfirmPassword').type('123456');
        cy.get('#register-button').click();

        cy.get('span.field-validation-error > span')
            .should('contain', 'Wrong email');
    });

    // 5️⃣ שדות ריקים
    it('Empty Fields Validation', () => {
        cy.get('#register-button').click();

        cy.get('span.field-validation-error > span')
            .should('contain', 'First name is required');
    });

});
