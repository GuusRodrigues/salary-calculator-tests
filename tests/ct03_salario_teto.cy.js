describe("CT-03 – Salário próximo ao teto", () => {
  it("Deve aplicar teto do INSS e IRRF máximo para R$ 7500,00", () => {
    cy.visit("/");

    cy.get("#salarioBruto").type("7500");
    cy.contains("Calcular").click();

    cy.get("#resultado").should("contain", "INSS: R$ 868.82");
    cy.get("#resultado").should("contain", "IRRF: R$ 927.57");
    cy.get("#resultado").should("contain", "Salário Líquido: R$ 5703.61");
  });
});
