/* ARQUIVO: script.js (Cérebro do Site) */

/* 1. LOGIN (Simulação) */
function fazerLogin(event) {
    event.preventDefault();
    let email = document.getElementById('login-email').value;
    let pass = document.getElementById('login-pass').value;

    if(email && pass) {
        alert("LOGIN REALIZADO! ✅\nBem-vindo à área do aluno.");
        window.location.href = "contato.html"; // Manda para o banco de dados
    } else {
        alert("Preencha seus dados!");
    }
}

/* 2. BANCO DE DADOS (Salvar Aluno) */
function salvarAluno(event) {
    event.preventDefault();

    // Pega os dados
    let nome = document.getElementById('nome').value;
    let email = document.getElementById('email').value;
    let plano = document.getElementById('plano').value;
    let data = new Date().toLocaleDateString();

    let novoAluno = { nome, email, plano, data };

    // Salva no navegador
    let lista = JSON.parse(localStorage.getItem('bd_fallen')) || [];
    lista.push(novoAluno);
    localStorage.setItem('bd_fallen', JSON.stringify(lista));

    alert("✅ MATRÍCULA SALVA COM SUCESSO!");
    document.getElementById('form-cadastro').reset();
    lerDados(); // Atualiza a tabela
}

/* 3. LER DADOS (Mostrar na Tabela) */
function lerDados() {
    let tabela = document.getElementById('tabela-corpo');
    if (!tabela) return;

    let lista = JSON.parse(localStorage.getItem('bd_fallen')) || [];
    tabela.innerHTML = "";

    lista.forEach((aluno, index) => {
        tabela.innerHTML += `
            <tr>
                <td>${aluno.nome}</td>
                <td>${aluno.email}</td>
                <td><span style="color:#00FFFF; font-weight:bold">${aluno.plano}</span></td>
                <td>${aluno.data}</td>
                <td><button onclick="deletar(${index})" style="color:red; background:none; border:none; cursor:pointer; font-weight:bold">X</button></td>
            </tr>
        `;
    });
}

function deletar(index) {
    if(confirm("Apagar este aluno?")) {
        let lista = JSON.parse(localStorage.getItem('bd_fallen')) || [];
        lista.splice(index, 1);
        localStorage.setItem('bd_fallen', JSON.stringify(lista));
        lerDados();
    }
}

/* 4. CALCULADORA IMC */
function calcularIMC() {
    let p = document.getElementById('peso').value;
    let a = document.getElementById('altura').value;
    let res = document.getElementById('res-imc');

    if(!p || !a) return alert("Digite peso e altura!");

    let imc = (p / (a * a)).toFixed(2);
    let cor = "#00FFFF";

    if(imc > 25) cor = "orange";
    if(imc > 30) cor = "red";

    res.innerHTML = `<h2 style="color:${cor}; font-size:2.5rem">${imc}</h2>`;
}

// Inicia o banco de dados ao abrir
document.addEventListener('DOMContentLoaded', lerDados);