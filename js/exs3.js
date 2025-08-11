// exs 3
let numero = [];

let par = 0;
let impar = 0;
let m500 = 0;
let e300e700 = 0;

for (let i = 0; i < 200; i++) {
  let num = Math.floor(Math.random() * 1001);
  numero.push(num);

  if (num % 2 === 0) {
    par++;
  } else {
    impar++;
  }

  if (num > 500) {
    m500++;
  }

  if (num >= 300 && num <= 700) {
    e300e700++;
  }
}

console.log("Números sorteados:", numero);
console.log("Total de pares:", par);
console.log("Total de ímpares:", impar);
console.log("Maiores que 500:", m500);
console.log("Entre 300 e 700:", e300e700);
