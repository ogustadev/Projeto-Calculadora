const display = document.querySelector("#display");

function InsertToDisplay(data) {
  display.value += data;
}

function clean() {
  display.value = "";
}

function back() {
  display.value = display.value.slice(0, -1);
}

function result() {
  try {
    let expression = display.value;

    // Converte símbolos primeiro para facilitar processamento
    expression = expression.replace(/÷/g, "/").replace(/x/g, "*");

    // Função auxiliar para calcular porcentagem
    const percentOf = (percent, value) =>
      (parseFloat(percent) / 100) * parseFloat(value);

    // Trata "número * número%" como "número% de número" (ex: 360 * 15% = 54)
    expression = expression.replace(
      /(\d+\.?\d*)\s*\*\s*(\d+\.?\d*)%/g,
      (_, num1, num2) => percentOf(num2, num1)
    );

    // Trata porcentagem em outras operações: "número operador número%" (ex 100 + 50% = "100+50")
    expression = expression.replace(
      /(\d+\.?\d*)\s*([+\-])\s*(\d+\.?\d*)%/g,
      (_, num1, op, num2) => `${num1} ${op} ${percentOf(num2, num1)}`
    );

    // Trata porcentagem simples: "50%" vira "0.5"
    expression = expression.replace(
      /(\d+\.?\d*)%/g,
      (_, num) => parseFloat(num) / 100
    );

    display.value = eval(expression);
  } catch {
    display.value = "Error";
  }
}
