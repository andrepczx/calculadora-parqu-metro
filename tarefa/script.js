class Estacionamento {
  constructor() {
    this.valores = {
      1: 30,
      1.75: 60,
      3: 120,
    };
  }

  calcularTempo(valor) {
    if (valor < 1) {
      return "Valor insuficiente. O mínimo é R$1,00.";
    }

    const precos = Object.keys(this.valores)
      .map(Number)
      .sort((a, b) => b - a);

    for (let preco of precos) {
      if (valor >= preco) {
        const tempo = this.valores[preco];
        const troco = (valor - preco).toFixed(2);
        return `Tempo: ${tempo} minutos. Troco: R$ ${troco}`;
      }
    }

    return "Valor inválido.";
  }
}

const estacionamento = new Estacionamento();

document.getElementById("calcularTempo").onclick = () => {
  const valor = parseFloat(document.getElementById("valorInserido").value);
  const resposta = estacionamento.calcularTempo(valor);
  document.getElementById("resposta").textContent = resposta;
};
