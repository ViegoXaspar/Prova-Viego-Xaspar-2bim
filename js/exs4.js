// Exercício 4
let salarios = [];
let idades = [];
let sexos = [];

let somaSalarios = 0;
let maiorSalario = 0;
let menorSalario = 20000;

let mulheres = 0;
let homens = 0;
let somaIdades = 0;

for (let i = 0; i < 300; i++) {
  let salario = Math.floor(Math.random() * 20001);
  let idade = Math.floor(Math.random() * 91);
  let sexo = Math.floor(Math.random() * 2);
  salarios.push(salario);
  idades.push(idade);
  sexos.push(sexo);

  somaSalarios += salario;
  somaIdades += idade;

  if (salario > maiorSalario) {
    maiorSalario = salario;
  }
  if (salario < menorSalario) {
    menorSalario = salario;
  }

  if (sexo === 1) {
    mulheres++;
  } else {
    homens++;
  }
}

console.log("Média de salário:", (somaSalarios / 300).toFixed(2));
console.log("Maior salário:", maiorSalario);
console.log("Menor salário:", menorSalario);
console.log("Quantidade de mulheres:", mulheres);
console.log("Quantidade de homens:", homens);
console.log("Média de idade:", (somaIdades / 300).toFixed(2));
