describe("CT-04 – Entrada inválida", () => {
  it("Deve exibir mensagem de erro quando o campo for vazio ou texto", () => {
    cy.visit("/index.html");

    cy.contains("button", "Calcular").click();
    cy.contains("Insira um valor numérico válido.");

    cy.get("#salarioBruto").type("abc");
    cy.contains("button", "Calcular").click();
    cy.contains("Insira um valor numérico válido.");
  });
});
