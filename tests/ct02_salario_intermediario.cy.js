describe("CT-02 – Salário na faixa intermediária", () => {
  it("Deve calcular INSS progressivo e IRRF para R$ 4500,00", () => {
    cy.visit("/");

    cy.get("#salarioBruto").type("4500");
    cy.contains("Calcular").click();

    cy.get("#resultado").should("contain", "INSS: R$ 448.82");
    cy.get("#resultado").should("contain", "IRRF: R$ 248.75");
    cy.get("#resultado").should("contain", "Salário Líquido: R$ 3802.44");
  });
});
