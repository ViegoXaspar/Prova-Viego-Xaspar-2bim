// exs 1
const n1 = (Math.ceil(Math.random()* 101 ))
const n2 = (Math.ceil(Math.random()* 101 ))
const n3 = (Math.ceil(Math.random()* 101 ))

console.log(`número 1 = ${n1}`);
console.log(`número 2 = ${n2}`);
console.log(`número 3 = ${n3}`);

let maior, menor, igual;

if (n1 < n2 && n1 < n3) {
    menor = n1;
    if (n2 <= n3) {
        igual = n2;
        maior = n3;
    } else {
        igual = n3;
        maior = n2;
    }
} else if (n2 < n1 && n2 < n3) {
    menor = n2;
    if (n1 <= n3) {
        igual = n1;
        maior = n3;
    } else {
        igual = n3;
        maior = n1;
    }
} else {
    menor = n3;
    if (n1 < n2) {
        igual = n1;
        maior = n2;
    } else {
        igual = n2;
        maior = n1;
    }
}

console.log(`Números em ordem crescente: ${menor} - ${igual} - ${maior}`);