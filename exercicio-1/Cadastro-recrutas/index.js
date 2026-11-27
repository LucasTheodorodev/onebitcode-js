const nome = prompt("Informe o primeiro nome do recruta");
const sobreNome = prompt("Informe o segundo nome do recruta");
const campoEstudo = prompt("Informe o campo de estudo do recruta");
const anoNascimento = prompt("Ano de nascimento do recruta");

alert(
  "Recruta cadastrado com sucesso!\n " + 
  "\nNome Completo: " + nome + " " + sobreNome + 
  "\nCampo de Estudo: " + campoEstudo + 
  "\nIdade: " + (2026 - anoNascimento));
