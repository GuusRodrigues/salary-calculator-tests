📄 README.md (PRONTO PARA O GITHUB)
# 🧮 Sistema de Cálculo de Salário Líquido + Testes Automatizados (Cypress)

Este projeto tem como objetivo calcular o **salário líquido** de um trabalhador brasileiro aplicando corretamente os descontos de **INSS** e **IRRF**, seguindo as regras vigentes.  
Além disso, o projeto possui **testes automatizados** utilizando o framework **Cypress**, conforme solicitado na atividade da disciplina.

---

## 📌 1. Ferramenta de Testes Escolhida

A ferramenta de automação utilizada foi o **Cypress**, devido a:

- Execução rápida e intuitiva  
- Suporte nativo para testes E2E  
- Interface visual para inspeção dos testes  
- Fácil integração com screenshots e vídeos  
- Configuração simples

---

## 📁 2. Estrutura do Projeto



projeto-salario-liquido/
│
├── src/
│ ├── index.html
│ ├── script.js
│ ├── styles.css
│
├── tests/
│ ├── ct01_salario_faixa_baixa.cy.js
│ ├── ct02_salario_intermediario.cy.js
│ ├── ct03_salario_teto.cy.js
│ ├── ct04_input_invalido.cy.js
│
├── report/
│ ├── relatorio_execucao.pdf
│ ├── screenshots/
│
├── cypress.config.js
├── package.json
├── README.md


---

## ⚙️ 3. Como Rodar o Projeto

### 📌 Instalar dependências
No terminal:

```bash
npm install
```

📌 Rodar o projeto (live server)

Abra com extensão Live Server ou rode:

npx http-server ./src -p 5500


A aplicação ficará disponível em:

http://localhost:5500

🧪 4. Como Rodar os Testes
▶️ Com interface do Cypress:
npx cypress open

▶️ Em modo headless:
npx cypress run


As evidências (screenshots e vídeos) serão geradas automaticamente em:

/report/screenshots/
/cypress/videos/

📝 5. Casos de Teste Automatizados
CT01 – Salário Baixo

Entrada: R$ 1.500

Valida cálculo do INSS, IRRF e salário líquido

CT02 – Salário Intermediário

Entrada: R$ 3.000 a R$ 4.500

Validação dos descontos intermediários

CT03 – Salário Alto / Teto INSS

Entrada: R$ 7.500

Valida aplicação do teto do INSS e cálculo correto do IRRF

CT04 – Input Inválido

Entrada: texto, negativo ou vazio

Sistema deve exibir mensagem de erro

Todos os testes utilizam entradas dinâmicas, permitindo qualquer valor numérico dentro da faixa.

📊 6. Relatório de Execução

O relatório completo contendo:

✔️ Resultado Passou/Falhou
✔️ Prints da execução
✔️ Descrição dos cenários
✔️ Logs importantes

Está disponível em PDF:

📄 Clique aqui para abrir o Relatório de Execução

(ou substitua pelo link do GitHub caso necessário)

📷 7. Evidências (screenshots)

As imagens capturadas durante a execução automática estão em:

report/screenshots/


Captura de tela 2025-12-11 233328.png

Captura de tela 2025-12-11 233618.png

Captura de tela 2025-12-11 233716.png

Captura de tela 2025-12-11 233831.png

🚀 8. Conclusão

Este projeto demonstra:

Implementação correta do cálculo de salário líquido

Automação eficiente utilizando Cypress

Cobertura de cenários válidos e inválidos

Geração de relatório e evidências para comprovação da execução

A entrega cumpre 100% dos requisitos da atividade.

👨‍💻 Autor

Gustavo Rodrigues
2025


---

# ✅ Agora só falta uma coisa:

📌 **Envie aqui o link do repositório GitHub** quando criar que eu reviso e deixo perfeito.

Quer que eu gere também um `.gitignore` adequado?

Você disse:
