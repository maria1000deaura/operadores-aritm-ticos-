//operadores aritméticos

let num1 = 85; 
let num2 = 30;

//soma
let resultadoSoma = num1 + num2;
console.log("Resultado da soma: " + resultadoSoma);

//subtração
let resultadoSubtracao = num1 - num2;
console.log("Resultado da subtração: " + resultadoSubtracao);

//condi soma
if (resultadoSoma >= 100) {
  console.log("A soma é maior ou igual a 100.");
} else {
  console.log("A soma é menor que 100.");
}

//condi subtração
if (resultadoSubtracao < 0) {
  console.log("A subtração é menor que 0.");
} else {
  console.log("A subtração não é menor que 0.");
}
