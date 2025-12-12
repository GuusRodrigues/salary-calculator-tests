describe("CT-01 – Salário na 1ª faixa (INSS apenas, IRRF isento)", () => {
  it("Deve calcular INSS, IRRF e Líquido corretamente para R$ 2000,00", () => {
    cy.visit("/index.html");

    cy.get("#salarioBruto").type("2000");
    cy.contains("button", "Calcular").click();

    cy.contains("INSS: R$ 158.82");
    cy.contains("IRRF: R$ 0.00");
    cy.contains("Salário Líquido: R$ 1841.18");
  });
});
