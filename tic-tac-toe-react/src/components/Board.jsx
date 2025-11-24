import Square from './Square';
import './board.css';

function Board({ xIsNext, squares, onPlay }) {
  function handleClick(i) {
    if (squares[i] || calculateWinner(squares)) {
      return;
    }
    const nextSquares = squares.slice();
    if (xIsNext) {
      nextSquares[i] = "X";
    } else {
      nextSquares[i] = "O";
    }
    onPlay(nextSquares);
  }

  function calculateWinner(squares) {
    const lines = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6]
    ];
    for (let i = 0; i < lines.length; i++) {
      const [a, b, c] = lines[i];
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return { winner: squares[a], winningLine: [a, b, c] };
      }
    }
    return null;
  }

  const result = calculateWinner(squares);
  const isDraw = squares.every(square => square !== null) && !result;
  let status;
  let winningLine = [];

  if (result) {
    status = "Winner: " + result.winner;
    winningLine = result.winningLine;
  } else if (isDraw) {
    status = "The game is a draw!";
  } else {
    status = "Next player: " + (xIsNext ? "X" : "O");
  }

  function renderSquares() {
    const rows = [];
    for (let row = 0; row < 3; row++) {
      const squaresRow = [];
      for (let col = 0; col < 3; col++) {
        const index = row * 3 + col;
        const isWinningSquare = winningLine.includes(index);
        squaresRow.push(
          <Square
            key={index}
            value={squares[index]}
            onSquareClick={() => handleClick(index)}
            className={isWinningSquare ? "square winning-square" : "square"}
          />
        );
      }
      rows.push(
        <div key={row} className="board-row">
          {squaresRow}
        </div>
      );
    }
    return rows;
  }

  return (
    <>
      <div className="status">{status}</div>
      {renderSquares()}
    </>
  );
}

export default Board;