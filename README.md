# Mazzi Cars

Site de uma loja de carros seminovos com catálogo de veículos e simulador de financiamento.

Arquivos do projeto:

- `index.html`: página principal com apresentação da loja, grade de carros e formulário.
- `css/style.css`: estilos da página, destaque nos campos com erro e ajuste para celular.
- `js/script.js`: seleção automática de preços, validação dos dados e cálculo das parcelas.
- `img/`: pasta com as quatro fotos dos veículos exibidos no catálogo.
- `README.md`: documentação do projeto.

## Simulador de financiamento

Ao escolher um modelo no formulário, o valor do carro é preenchido automaticamente e o envio é validado dentro de um bloco `try/catch`. O sistema confere se há campos vazios antes de converter para número, aceita valores entre R$ 15.000,00 e R$ 1.000.000,00, exige entrada mínima de 10% e menor que o preço do veículo, e permite de 12 a 60 parcelas inteiras com taxa fixa de 1,5% ao mês. Quando há erro, o campo é destacado e o formulário continua funcionando para corrigir e enviar novamente.
