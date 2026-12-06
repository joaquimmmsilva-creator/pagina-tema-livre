# Mazzi Cars

Site de uma loja de carros seminovos com catálogo de veículos e simulador de financiamento.

Arquivos do projeto:

- `index.html`: página principal com apresentação da loja, grade de carros e formulário.
- `css/style.css`: estilos da página, destaque nos campos com erro e ajuste para celular.
- `js/script.js`: seleção automática de preços, validação dos dados e cálculo das parcelas.
- `img/`: pasta com as quatro fotos dos veículos exibidos no catálogo.
- `README.md`: documentação do projeto, testes do formulário e créditos das imagens.

## Simulador de financiamento

Ao escolher um modelo no formulário, o valor do carro é preenchido automaticamente e o envio é validado dentro de um bloco `try/catch`. O sistema confere se há campos vazios antes de converter para número, aceita valores entre R$ 15.000,00 e R$ 1.000.000,00, exige entrada mínima de 10% e menor que o preço do veículo, e permite de 12 a 60 parcelas inteiras com taxa fixa de 1,5% ao mês. Quando há erro, o campo é destacado e o formulário continua funcionando para corrigir e enviar novamente.

## Testes realizados no formulário

- Campos vazios no envio: bloqueou a simulação e pediu para selecionar um modelo antes de calcular.
- Valor do carro abaixo de R$ 15.000,00: recusou o valor `10000` e destacou o campo de valor.
- Entrada menor que 10%: no Honda Civic LX 2022 (R$ 138.000,00), entrada de R$ 10.000,00 foi recusada informando o mínimo de R$ 13.800,00.
- Entrada igual ou maior que o valor do carro: no Polo (R$ 96.000,00) com entrada de R$ 96.000,00, exibiu erro exigindo entrada menor que o veículo.
- Parcelas quebradas ou fora de 12 a 60: recusou `24.5` pedindo número inteiro e recusou `72` informando o limite entre 12 e 60 meses.
- Envio válido (Honda Civic LX 2022): valor de R$ 138.000,00, entrada de R$ 28.000,00 e 48 parcelas calculou R$ 110.000,00 financiados e 48x de R$ 3.231,25.
- Novo envio válido após erro: após a recusa das 72 parcelas no Volkswagen Polo TSI 2023 (R$ 96.000,00), corrigindo a entrada para R$ 20.000,00 e o prazo para 36x, calculou normalmente 36x de R$ 2.747,58.

## Origem das imagens

- `img/civic.jpg` - MercurySable99 (CC BY-SA 4.0): https://commons.wikimedia.org/wiki/File:2022_Honda_Civic_LX_Sedan,_front_right,_11-02-2022.jpg
- `img/corolla-cross.jpg` - JustAnotherCarDesigner (CC BY-SA 4.0): https://commons.wikimedia.org/wiki/File:Toyota_Corolla_Cross_GR_Sport_001.jpg
- `img/polo.jpg` - Tokumeigakarinoaoshima (CC BY-SA 4.0): https://commons.wikimedia.org/wiki/File:Volkswagen_Polo_TSI_Highline_(AWCHZ)_front.jpg
- `img/hilux.jpg` - M 93 (CC BY-SA 3.0): https://commons.wikimedia.org/wiki/File:Toyota_Hilux_Double_Cab_3.0_D-4D_front.jpg

## Uso de ferramentas externas

O projeto foi desenvolvido apenas com HTML, CSS e JavaScript puros, sem bibliotecas ou frameworks de terceiros.
Uma ferramenta de inteligência artificial foi utilizada como apoio na revisão do código e na organização do projeto.

