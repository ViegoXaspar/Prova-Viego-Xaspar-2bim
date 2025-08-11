// exs 2
let rep = 0 ;


for (let i = 1; i <= 10; i++) {

  rep += i + "/" + (i * 2);
  
  if (i < 10) {
    rep += " - ";
  }
}
console.log(rep);
