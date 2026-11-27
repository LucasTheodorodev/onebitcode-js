const carro1 = prompt("Escreva o nome do primeiro carro")
const carro2 = prompt("Escreva o nome do segundo carro")

const velocidade1 = parseFloat(prompt("Escreva a velocidade do primeiro carro"))
const velocidade2 = parseFloat(prompt("Escreva a velocidade do segundo carro"))

if (velocidade1 > velocidade2) {
  alert(carro1 + " é mais rápido que o " + carro2)
} else if (velocidade2 > velocidade1) {
  alert(carro2 + " é mais rápido que o " + carro1)
} else {
  alert(carro1 + " e " + carro2 + " possuem a mesma velocidade")
}