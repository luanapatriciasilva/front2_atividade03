
let nomes = ["Ana", "Bruno", "Carlos", "Daniela", "Eduardo"];
console.log("Terceiro nome:", nomes[2]); // Lembre: começa no índice 0


nomes.push("Fernanda");   // adiciona no final
nomes.unshift("Zélia");   // adiciona no início
console.log("Após adicionar nomes:", nomes);

nomes.pop(); // remove o último
console.log("Após remover o último nome:", nomes);


let numeros = [2, 4, 6, 8];
let dobrados = numeros.map(function(valor) {
  return valor * 2;
});
console.log("Números dobrados:", dobrados);

let lista = [1, 3, 5, 7, 9];
let maioresQueCinco = lista.filter(function(valor) {
  return valor > 5;
});
console.log("Maiores que 5:", maioresQueCinco);
