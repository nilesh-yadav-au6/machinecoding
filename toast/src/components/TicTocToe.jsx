import { useState } from "react";
import useTicTakToe from '../hooks/useTicTakToe';

function TicTacToe() {
    const { board, handleClick, gameStatusMessage, currentPlayer } = useTicTakToe();


    return (
        <>
            <h1>Tic Tac Toe</h1>
            <p>Current Player : {gameStatusMessage()}</p>

            <div className="board">
                {board.map((item, index) => <button className="cell" disabled={board[index] !== null} onClick={() => handleClick(index)}>
                    {board[index]}
                </button>)}
            </div>
        </>
    )
}

export default TicTacToe;   