const nome = "Ana"
let idade = 32
let cidade = "Caucaia"
let profissao = "Dentista"
let anoAtual = 2025
let anoNascimento = anoAtual - idade
let salario = 2000
let bonus = 500
let mes = salario + bonus
let ano = mes * 12
let anoTotal= ano * 2

alert( ` ==========RELÁTORIO DO USUÁRIO==========
Nome: ${nome}
Idade: ${idade}
Ano de nascimento: ${anoNascimento}
Cidade: ${cidade}
Profissão: ${profissao}

Salário base: U$${salario}
Bônus: U$${bonus}
Total mensal: U$${mes}
Total ano: U$${ano}
Total anual (salário dobrado):$${anoTotal}
=======================================
`)
