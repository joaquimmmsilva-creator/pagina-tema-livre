// Simulador de financiamento da Mazzi Cars
// Preenche o valor do veículo pelo modelo escolhido e calcula parcelas pela Tabela Price.

const precosCarros = {
  'Honda Civic LX 2022': 138000,
  'Toyota Corolla Cross 2023': 158000,
  'Volkswagen Polo TSI 2023': 96000,
  'Toyota Hilux 3.0 4x4': 189000,
};

// Formata valores em Real brasileiro (BRL)
const formatarReal = (v) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

// Converte texto em número válido e verifica inteiro quando necessário
function lerNumero(textoBruto, nomeCampo, inteiro = false) {
  const texto = String(textoBruto).trim().replace(',', '.');
  const num = Number(texto);
  if (Number.isNaN(parseFloat(texto)) || Number.isNaN(num) || !Number.isFinite(num)) {
    throw new Error(`Informe um valor numérico válido para ${nomeCampo}.`);
  }
  if (inteiro && (!Number.isInteger(num) || num !== parseInt(texto, 10))) {
    throw new Error(`O campo ${nomeCampo} deve receber um número inteiro.`);
  }
  return num;
}

// Configura os eventos do formulário após o carregamento da página
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('form-simulador');
  const resultado = document.getElementById('resultado');
  const [campoCarro, campoValor, campoEntrada, campoParcelas] = [
    'carro', 'valor-carro', 'valor-entrada', 'parcelas',
  ].map((id) => document.getElementById(id));
  const campos = [campoCarro, campoValor, campoEntrada, campoParcelas];

  // Preenche o valor do carro ao selecionar um modelo da loja e limpa erros
  campoCarro.addEventListener('change', () => {
    if (Object.prototype.hasOwnProperty.call(precosCarros, campoCarro.value)) {
      campoValor.value = String(precosCarros[campoCarro.value]);
      campoValor.classList.remove('campo-erro');
    }
    campoCarro.classList.remove('campo-erro');
  });

  // Remove a borda de erro quando o usuário digita novamente no campo
  campos.forEach((campo) => campo.addEventListener('input', () => campo.classList.remove('campo-erro')));

  // Valida e calcula as parcelas dentro de try/catch ao enviar o formulário
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    campos.forEach((campo) => campo.classList.remove('campo-erro'));
    let campoComErro = null;

    try {
      // Confere campos vazios antes de converter para número
      const obrigatorios = [
        [campoCarro, 'Selecione um modelo de veículo antes de simular.'],
        [campoValor, 'Informe o valor do veículo.'],
        [campoEntrada, 'Informe o valor da entrada.'],
        [campoParcelas, 'Informe o número de parcelas.'],
      ];
      for (const [campo, mensagem] of obrigatorios) {
        if (campo.value.trim() === '') {
          campoComErro = campo;
          throw new Error(mensagem);
        }
      }

      // Valida valor do veículo (R$ 15.000,00 a R$ 1.000.000,00)
      campoComErro = campoValor;
      const valorCarro = lerNumero(campoValor.value, 'o valor do veículo');
      if (valorCarro < 15000 || valorCarro > 1000000) throw new Error('O valor do carro deve estar entre R$ 15.000,00 e R$ 1.000.000,00.');

      // Valida entrada mínima de 10% e menor que o valor do carro
      campoComErro = campoEntrada;
      const valorEntrada = lerNumero(campoEntrada.value, 'o valor da entrada');
      const entradaMinima = Number((valorCarro * 0.1).toFixed(2));
      if (valorEntrada < entradaMinima) throw new Error(`A entrada mínima é de 10% (${formatarReal(entradaMinima)}).`);
      if (valorEntrada >= valorCarro) throw new Error('A entrada precisa ser menor que o valor do carro.');

      // Valida parcelas inteiras entre 12 e 60 meses
      campoComErro = campoParcelas;
      const parcelas = lerNumero(campoParcelas.value, 'as parcelas', true);
      if (parcelas < 12 || parcelas > 60) throw new Error('A quantidade de parcelas deve ficar entre 12 e 60 meses.');
      campoComErro = null;

      // Calcula a parcela pela Tabela Price com taxa fixa de 1,5% ao mês
      const i = 0.015;
      const valorFinanciado = valorCarro - valorEntrada;
      const fator = Math.pow(1 + i, parcelas);
      const valorParcela = valorFinanciado * ((i * fator) / (fator - 1));
      const totalPagar = valorParcela * parcelas;

      // Exibe o resultado criando elementos DOM seguros com textContent
      resultado.textContent = '';
      resultado.className = 'resultado sucesso';
      const adicionar = (tag, texto) => {
        const el = document.createElement(tag);
        el.textContent = texto;
        resultado.appendChild(el);
      };
      adicionar('strong', `Simulação para ${campoCarro.value}`);
      adicionar('p', `Valor financiado: ${formatarReal(valorFinanciado)}`);
      adicionar('p', `Parcelas: ${parcelas}x de ${formatarReal(valorParcela)} (taxa de 1,5% ao mês)`);
      adicionar('p', `Total a pagar: ${formatarReal(totalPagar)}`);
    } catch (erro) {
      resultado.className = 'resultado erro';
      resultado.textContent = erro.message;
      if (campoComErro) {
        campoComErro.classList.add('campo-erro');
        campoComErro.focus();
      }
    }
  });
});
