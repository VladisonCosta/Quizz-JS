function carregarQuiz() {
    window.location.href = 'menu/index.html';
}

function carregarMatricial() {
    window.location.href = 'imagensanim.html';
}
function carregarConceitos() {
    window.location.href = 'conceitos.html';
}
function carregarPrincipal() {
    window.location.href = 'index.html';
}

function iniciarQuiz() {
    fetch("quiz/perguntas.json")
        .then(r => r.json())
        .then(perguntas => {
            perguntas = perguntas.sort(() => Math.random() - 0.5).slice(0, 5);

            let index = 0;
            let acertos = 0;

            function mostrarPergunta() {
                const p = perguntas[index];

                document.getElementById("conteudo").innerHTML = `
                    <h2>Quiz – Pergunta ${index + 1} de 5</h2>
                    <p>${p.pergunta}</p>
                    ${p.opcoes.map((op, i) =>
                        `<button class="opcao" data-i="${i}">${op}</button>`
                    ).join("<br><br>")}
                `;

                document.querySelectorAll(".opcao").forEach(btn => {
                    btn.onclick = () => {
                        if (parseInt(btn.dataset.i) === p.correta) acertos++;

                        index++;
                        if (index < 5) mostrarPergunta();
                        else mostrarResultado(acertos);
                    };
                });
            }

            function mostrarResultado(acertos) {
                const pct = (acertos / 5) * 100;
                document.getElementById("conteudo").innerHTML = `
                    <h2>Resultado</h2>
                    <p>Você acertou <strong>${acertos}</strong> de 5 perguntas.</p>
                    <p>Percentual: <strong>${pct}%</strong></p>
                    <button onclick="carregarPagina('quiz')">Tentar novamente</button>
                `;
            }

            mostrarPergunta();
        });
}
