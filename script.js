function corrigirQuiz(){

    let pontos = 0;

    const respostas = document.querySelectorAll('input[type="radio"]:checked');

    respostas.forEach((resposta) => {
        if(resposta.value === "certo"){
            pontos++;
        }
    });

    const resultado = document.getElementById("resultado");

    if(pontos === 5){
        resultado.innerHTML =
        "🏆 Parabéns! Você acertou tudo! Nota: 10";
    }
    else if(pontos >= 3){
        resultado.innerHTML =
        `😊 Você fez ${pontos} pontos. Muito bem!`;
    }
    else{
        resultado.innerHTML =
        `📚 Você fez ${pontos} pontos. Continue aprendendo sobre sustentabilidade!`;
    }

}