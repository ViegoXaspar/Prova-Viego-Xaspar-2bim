const numero1 = (Math.ceil(Math.random()* 101 ))
const numero2 = (Math.ceil(Math.random()* 101 ))
const numero3 = (Math.ceil(Math.random()* 101 ))

console.log(`número 1 = ${numero1}`);
console.log(`número 2 = ${numero2}`);
console.log(`número 3 = ${numero3}`);

if (numero1 > numero2 > numero3) {
    console.log(`Número sorteado em ordem crescente:${numero1}, ${numero2}, ${numero3}`);
    
} else if (numero1 > numero3 > numero2){
     console.log(`Número sorteado em ordem crescente:${numero1}, ${numero3}, ${numero3}`);
     
} else if (numero2 > numero1 > numero3){
     console.log(`Número sorteado em ordem crescente:${numero2}, ${numero1}, ${numero3}`);
     
} else if (numero2 > numero3 > numero1){
     console.log(`Número sorteado em ordem crescente:${numero2}, ${numero3}, ${numero1}`);
     
} else if (numero3 > numero1 > numero2){
     console.log(`Número sorteado em ordem crescente:${numero3}, ${numero1}, ${numero2}`);
     
} else if (numero3 > numero2 > numero1){
     console.log(`Número sorteado em ordem crescente:${numero3}, ${numero2}, ${numero1}`);
     
}










else{
    console.log(`Número sorteado em ordem crescente:${numero1}, ${numero2}, ${numero3}`);
    
}