import { useState } from "react";
import Square from "./Square";
const Board = () => {
  const [state, setState] = useState(Array(9).fill(null));
  const [isXTurn, setIsXTern] = useState(true);
  let [count, setCount] = useState(0);

  console.log("log");

  const checkWinner = () => {
    const winnerLogic = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ];
    for (let logic of winnerLogic) {
      const [a, b, c] = logic;
      //   console.log("a");

      if (state[a] !== null && state[a] === state[b] && state[a] === state[c]) {
        return state[a];
      }
    }
    return false;
  };
  let isWinner = checkWinner();

  if (count === 9 && !isWinner) {
    console.log("9");
  }

  const handleReset = () => {
    setState(Array(9).fill(null));
    setCount(0);
  };

  const handleClick = (index) => {
    setCount(count + 1);

    if (state[index] !== null) {
      return;
    }
    const copyState = [...state];
    copyState[index] = isXTurn ? "X" : "0";
    setState(copyState);
    setIsXTern(!isXTurn);
  };
  return (
    <>
      {" "}
      {isWinner ? (
        <div className="center">
          <h1>Win : {isWinner}</h1>
          <button className="play-again-btn" onClick={() => handleReset()}>
            Play Again
          </button>
        </div>
      ) : (
        <div className="board-container">
          <h3 className="center">Player {isXTurn ? "X" : "0"} Please Move</h3>
          {count === 9 && !isWinner ? (
            <button className="center reset-btn" onClick={handleReset}>
              Reset
            </button>
          ) : (
            <></>
          )}
          {/* <h2>{count}</h2> */}
          <div className="board-row">
            <Square
              onClick={() => {
                handleClick(0);
              }}
              value={state[0]}
            />
            <Square
              onClick={() => {
                handleClick(1);
              }}
              value={state[1]}
            />
            <Square
              onClick={() => {
                handleClick(2);
              }}
              value={state[2]}
            />
          </div>
          <div className="board-row">
            <Square
              onClick={() => {
                handleClick(3);
              }}
              value={state[3]}
            />
            <Square
              onClick={() => {
                handleClick(4);
              }}
              value={state[4]}
            />
            <Square
              onClick={() => {
                handleClick(5);
              }}
              value={state[5]}
            />
          </div>
          <div className="board-row">
            <Square
              onClick={() => {
                handleClick(6);
              }}
              value={state[6]}
            />
            <Square
              onClick={() => {
                handleClick(7);
              }}
              value={state[7]}
            />
            <Square
              onClick={() => {
                handleClick(8);
              }}
              value={state[8]}
            />
          </div>
        </div>
      )}
    </>
  );
};

export default Board;
