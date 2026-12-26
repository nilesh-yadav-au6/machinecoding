import { useState } from "react";

const useTicTakToe = () => {

    const [currentPlayer, setCurrentPlayer] = useState("X");
    const [board, setBoard] = useState(Array(9).fill(null));
    const [gameStatus, setGameStatus] = useState('playing');

    const WINING_METRX = [
        [0,1,2],
        [3,4,5],
        [6,7,8],
        [0,3,6],
        [1,4,7],
        [2,5,8],
        [0,4,8],
        [2,4,6]
    ]

    const calculateWinner = (currentBoard) => {
        for (let i = 0 ; i < WINING_METRX.length; i++) {
            const [a,b,c] = WINING_METRX[i];
            if(currentBoard[a] && currentBoard[a] === currentBoard[b] && currentBoard[a] === currentBoard[c]){
                return currentBoard[a];
            }
        }

        return null;
    }

    const handleClick = (index) => {
        const winner = calculateWinner(board);

        if (winner || gameStatus !== 'playing') return;

        const newBoard = [...board];
        newBoard[index] = currentPlayer === 'X' ? 'X' : 'O';
        setBoard(newBoard)
        setCurrentPlayer(currentPlayer === 'X' ? 'O' : 'X')
    }

    const gameStatusMessage = () => {
        const winner = calculateWinner(board);
        if(winner){
            return `Player ${currentPlayer === 'X' ? 'O' : 'X'} is winner`
        }

        if(!board.includes(null)) return `Game is draw`
        return  `Player ${currentPlayer === 'X' ? 'X' : 'O'}`
    }

    

    return { board, handleClick, gameStatusMessage, currentPlayer }
}

export default useTicTakToe;