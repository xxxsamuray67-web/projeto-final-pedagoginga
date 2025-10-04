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
    statusText.textContent = `vez do jogador ${currentPlayer}`;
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
    
    checkWinner();
}

function checkWinner(){
    let roundWon = false;

    //percorre todas as condições de vitoria 
    for (let i = 0; i < winningConditions.length; i+=1) {
        const [a, b, c,] = winningConditions[i]
        if (board[a] && board[a] === board[b] && board[a] === board[c]){
            roundWon = true;
            break;
        }
    }

    //se alguem venceu 
    if (roundWon) {
        statusText.textContent = `jogador ${currentPlayer} venceu!`;
        gameActive = false;
        return;
     } 

      // se todas as celulas estiverem preenchidas e ninguem ganhou, empate
     if (!board.includes("")){
        statusText.textContent = "empate!";
        gameActive = false;
        return;
     }
   
     // inverte jogador 
     if (currentPlayer === "X"){
         currentPlayer = "O";
     } else {
        currentPlayer = "X";
     }
     statusText.textContent = `vez do jogador ${currentPlayer}`;

 }

 function restartGame() {
    currentPlayer = "X";
    board = ["","","","","","","","",""];
    gameActive = true;
    statusText.textContent = `vez do jogador ${currentPlayer}`;

    for (let i = 0; i < cells.length; i+=1) {
        cells[i].textContent = "";
        cells[i].classList.remove("x");
        cells[i].classList.remove("o");
    }
 }
 
 initializeGames();