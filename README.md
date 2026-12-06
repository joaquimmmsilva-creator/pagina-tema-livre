# Mazzi Cars - Loja de Seminovos

Projeto de site de página única responsivo feito para a loja fictícia **Mazzi Cars**, com catálogo de carros seminovos e um simulador de financiamento pela Tabela Price em JavaScript puro.

## Dados da Disciplina

- **Instituição:** SENAI Santa Catarina - Curso Técnico em Desenvolvimento de Sistemas
- **Unidade Curricular:** Programação de Aplicativos
- **Turma:** T TDSEM25M1/M3
- **Professor:** Ewerton de Oliveira Cercal

## Estrutura do Projeto

```text
tecnicosite/
├── index.html
├── README.md
├── css/style.css
├── js/script.js
└── img/ (civic.jpg, corolla-cross.jpg, polo.jpg, hilux.jpg)
```

- `index.html`: página principal com seções sobre a loja, grade com 4 carros em estoque, formulário do simulador e rodapé.
- `css/style.css`: estilos da página, destaque de erro nos campos (`.campo-erro`), caixas de feedback e ajuste para celular (`@media (max-width: 650px)`).
- `js/script.js`: preenchimento automático do preço pelo modelo selecionado, validação dos dados dentro de `try/catch` e cálculo das parcelas.
- `img/civic.jpg`, `img/corolla-cross.jpg`, `img/polo.jpg`, `img/hilux.jpg`: fotos reais dos quatro modelos exibidos no catálogo.
- `README.md`: documentação do projeto, testes realizados e créditos das imagens.

## Como Funciona o Simulador

Ao escolher um carro no `<select>`, o campo de valor é preenchido com o preço da loja (ou o usuário pode escolher `Outro` e digitar um valor). Quando o formulário é enviado, o JavaScript bloqueia o recarregamento com `event.preventDefault()` e valida tudo em um bloco `try/catch`:

- Confere se `carro`, `valor-carro`, `valor-entrada` ou `parcelas` está vazio antes de converter para número.
- Converte os textos numéricos e valida se são números finitos (e inteiro no caso das parcelas).
- Exige valor do veículo entre **R$ 15.000,00** e **R$ 1.000.000,00**, entrada mínima de **10%** e menor que o valor do carro, e prazo de **12 a 60 parcelas**.
- Calcula a parcela pela Tabela Price com taxa fixa de **1,5% ao mês** (`valorFinanciado * ((i * fator) / (fator - 1))`) e mostra o resultado formatado em reais (`BRL`).
- Em caso de erro, exibe a mensagem na caixa vermelha, marca o campo com `.campo-erro`, coloca o foco nele e mantém o formulário funcionando para tentar de novo.

## Registro de Testes do Formulário

Testes executados no navegador Chrome sobre o `index.html` e `js/script.js`:

| ID | Cenário Testado | Entradas | Resultado Esperado | Resultado Obtido |
| :--- | :--- | :--- | :--- | :--- |
| CT-01 | Campos vazios | Todos os campos em branco | Bloquear envio antes da conversão numérica e destacar `#carro` | Aprovado: `"Selecione um modelo de veículo antes de simular."` e `.campo-erro` em `#carro` |
| CT-02 | Valor do carro fora do limite | Modelo `Outro`, valor `10000`, entrada `2000`, `24`x | Recusar valor fora de R$ 15.000 a R$ 1.000.000 | Aprovado: `"O valor do carro deve estar entre R$ 15.000,00 e R$ 1.000.000,00."` |
| CT-03 | Entrada menor que 10% | `Honda Civic LX 2022` (`138000`), entrada `10000`, `48`x | Recusar entrada e informar mínimo de R$ 13.800,00 | Aprovado: `"A entrada mínima é de 10% (R$ 13.800,00)."` com foco em `#valor-entrada` |
| CT-04 | Entrada igual ou maior que o carro | `Volkswagen Polo TSI 2023` (`96000`), entrada `96000`, `36`x | Impedir financiamento sem saldo devedor | Aprovado: `"A entrada precisa ser menor que o valor do carro."` |
| CT-05 | Parcelas decimais ou fora de 12-60 | Polo `96000`, entrada `20000`, `24.5`x (e `72`x) | Rejeitar número decimal ou prazo fora de 12 a 60 meses | Aprovado: `24.5` pediu número inteiro; `72` pediu entre `12 e 60 meses` |
| CT-06 | Cálculo válido (Honda Civic LX 2022) | `Honda Civic LX 2022` (`138000`), entrada `28000`, `48`x | Aprovar e calcular parcelas pela Tabela Price (1,5% a.m.) | Aprovado: financiado R$ 110.000,00, `48x` de R$ 3.231,25, total R$ 155.100,00 |
| CT-07 | Novo cálculo válido após erro | Polo (`96000`), entrada `20000`, erro em `72`x -> corrigir para `36`x | Limpar erro e calcular normalmente sem recarregar | Aprovado: financiado R$ 76.000,00, `36x` de R$ 2.747,58, total R$ 98.912,95 |

## Origem das Imagens

Fotos reais dos veículos obtidas no Wikimedia Commons:

| Arquivo | Autor | Licença | Fonte Original |
| :--- | :--- | :--- | :--- |
| `img/civic.jpg` | MercurySable99 | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:2022_Honda_Civic_LX_Sedan,_front_right,_11-02-2022.jpg |
| `img/corolla-cross.jpg` | JustAnotherCarDesigner | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Toyota_Corolla_Cross_GR_Sport_001.jpg |
| `img/polo.jpg` | Tokumeigakarinoaoshima | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Volkswagen_Polo_TSI_Highline_(AWCHZ)_front.jpg |
| `img/hilux.jpg` | M 93 | CC BY-SA 3.0 | https://commons.wikimedia.org/wiki/File:Toyota_Hilux_Double_Cab_3.0_D-4D_front.jpg |

## Uso de Ferramentas de IA e Recursos

O site foi feito com **HTML, CSS e JavaScript puros**, sem bibliotecas ou frameworks externos. A ferramenta **Google Antigravity** foi usada como apoio na revisão do código, validação dos testes e organização desta documentação.

## Como Abrir e Evidências

1. Baixe a pasta do projeto e abra `index.html` no navegador (Chrome, Edge ou Firefox).
2. No celular ou tablet (`max-width: 650px`), a grade passa para 1 coluna sem barra horizontal.

- **E1 / E2:** HTML5 semântico com links externos e layout responsivo para desktop e celular.
- **E3:** validação completa com `try/catch`, cálculo pela Tabela Price (1,5% a.m.) e reenvio após erro.
- **E4:** código comentado em português, registro de testes, origem das fotos reais, uso de IA e commits no Git.
