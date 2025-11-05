import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [started, setStarted] = useState(false);
  const [timeLeft, setTimeLeft] = useState(60);
  const [word, setWord] = useState('');
  const [foundWords, setFoundWords] = useState([]);
  const [message, setMessage] = useState('');

  // Timer logic
  useEffect(() => {
    if (started && timeLeft > 0) {
      const timer = setInterval(() => setTimeLeft(t => t - 1), 1000);
      return () => clearInterval(timer);
    }
  }, [started, timeLeft]);

  const handleStart = () => {
    setStarted(true);
    setTimeLeft(60);
    setFoundWords([]);
    setMessage('');
  };

  const handleStop = () => {
    setStarted(false);
    setMessage('Game over! Thanks for playing!');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleaned = word.trim().toLowerCase();
    if (!cleaned) return;

    if (foundWords.includes(cleaned)) {
      setMessage(`"${cleaned}" was already found!`);
    } else {
      setFoundWords([...foundWords, cleaned]);
      setMessage('');
    }
    setWord('');
  };

  const [board, setBoard] = useState([]);

  useEffect(() => {
    if (started) {
      fetch('https://segmentprovide-balladrandom-8000.codio.io/api/game/create/4')
        .then(res => res.json())
        .then(data => {
          const parsedGrid = JSON.parse(data.grid);
          setBoard(parsedGrid);
        })
        .catch(err => console.error(err));
    }
  }, [started]);


  return (
    <div className="App">
      <h1>Boggle Solitaire</h1>

      {!started ? (
        <button className="start-btn" onClick={handleStart}>Start</button>
      ) : (
        <button className="stop-btn" onClick={handleStop}>Stop</button>
      )}

      {started && (
        <div>
          <p className="timer">Time Left: {timeLeft}s</p>

          <div className="board">
            {board.flat().map((letter, i) => (
              <div key={i} className="tile">{letter}</div>
            ))}
          </div>


          <form onSubmit={handleSubmit}>
            <input
              type="text"
              value={word}
              onChange={(e) => setWord(e.target.value)}
              placeholder="Enter a word"
            />
            <button type="submit">Submit</button>
          </form>

          <p className="message">{message}</p>

          <h3>Words Found:</h3>
          <ul>
            {foundWords.map((w, i) => (
              <li key={i}>{w}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default App;
