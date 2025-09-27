//  selecione as celulas do tabuleiro (9 divs com classe "cell")
const cells = document.querySelectorAll(".cell");
// selecione a area de status (quem joga, vitoria ou empate)
const statusText = document.getElementById("status");
// seleciona o botão de reiniciar
const restartBtn = document.getElementById("restart");

// define quem e o jogador 
let currentPlayer = "X";

// array que representa o tabuleiro (9 posicoes)
let board = ["","","","","","","","",""]

// variavel para controlar se o jogo ainda esta em andamento 
let gameActive = true;

const winningConditions = [
    [0,1,2], // linha superior 
    [3,4,5], // linha do meio
    [6,7,8], // linha inferior 
    [0,3,6], // coluna esquerda 
    [1,4,7], // coluna do meio 
    [2,5,8], // coluna direita 
    [0,4,8], // diagonal principal 
    [2,4,6], // diagonal secundaria 
];

function initializeGames() {
    for(let i = 0; i < 9; i++){
        cells[i].addEventListener("click", handlerCellClick)
    }
    restartBtn.addEventListener("click", restartGame);
    statusText.textContent = 'vez do jogador ${currentPlayer}';
}

function handlerCellClick(event) {
    const cell = event.target
    const index = cell.getAttribute("data-index");


    if (board[index] !== "" || !gameActive) {
        return
    };

    board[index] = currentPlayer;
    cell.textContent = currentPlayer;
    if (currentPlayer === "X"){
        cell.classList.add("x")
    } else{ 
        cell.classList.add("o")
    }
    
    checkWinner()
}