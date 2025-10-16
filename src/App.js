import React, { useState, useEffect } from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import "bootstrap/dist/css/bootstrap.min.css";
import "animate.css";
import "./App.css";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

function App() {
  const choices = ["Rock", "Paper", "Scissor"];
  const [player, setPlayer] = useState("");
  const [computer, setComputer] = useState("");
  const [result, setResult] = useState("");
  const [score, setScore] = useState({ wins: 0, losses: 0, draws: 0 });
  const [history, setHistory] = useState([]);
  const [tip, setTip] = useState("");
  const [darkMode, setDarkMode] = useState(false);

  // Fetch tip from API
  const fetchTip = async () => {
    try {
      const res = await fetch("https://api.adviceslip.com/advice");
      const data = await res.json();
      setTip(data.slip.advice);
    } catch {
      setTip("Play fair and have fun!");
    }
  };

  useEffect(() => fetchTip(), []);

  const playGame = (choice) => {
    const comp = choices[Math.floor(Math.random() * 3)];
    setPlayer(choice);
    setComputer(comp);

    let res = "";
    if (choice === comp) {
      res = "Draw";
      setScore((prev) => ({ ...prev, draws: prev.draws + 1 }));
    } else if (
      (choice === "Rock" && comp === "Scissor") ||
      (choice === "Paper" && comp === "Rock") ||
      (choice === "Scissor" && comp === "Paper")
    ) {
      res = "You Win!";
      setScore((prev) => ({ ...prev, wins: prev.wins + 1 }));
    } else {
      res = "You Lose!";
      setScore((prev) => ({ ...prev, losses: prev.losses + 1 }));
    }
    setResult(res);

    // Update history
    setHistory((prev) => [...prev, { player: choice, computer: comp, result: res }]);
  };

  const chartData = {
    labels: ["Wins", "Losses", "Draws"],
    datasets: [
      {
        label: "Game Stats",
        data: [score.wins, score.losses, score.draws],
        backgroundColor: ["#28a745", "#dc3545", "#6c757d"],
      },
    ],
  };

  return (
    <div
      className={`container text-center p-4 ${darkMode ? "bg-dark text-light" : "bg-light text-dark"}`}
      style={{ minHeight: "100vh", fontFamily: "Segoe UI, Tahoma, Geneva, Verdana, sans-serif" }}
    >
      {/* Theme Toggle */}
      <div className="d-flex justify-content-end mb-3">
        <button className="btn btn-secondary" onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? "Light Mode" : "Dark Mode"}
        </button>
      </div>

      <h1 className="mb-4 animate__animated animate__bounce">🪨 Paper ✂️ Scissor Game</h1>

      {/* Game Buttons */}
      <div className="mb-3">
        {choices.map((c) => (
          <button
            key={c}
            className="btn btn-primary mx-2 choice-btn"
            onClick={() => playGame(c)}
          >
            {c}
          </button>
        ))}
      </div>

      {/* Result Display */}
      <div
        className={`p-3 mt-3 rounded shadow ${
          darkMode ? "bg-secondary text-light" : "bg-white text-dark"
        } animate__animated animate__fadeIn`}
      >
        <h4>Player Choice: {player || "-"}</h4>
        <h4>Computer Choice: {computer || "-"}</h4>
        <h2
          className={
            result === "You Win!"
              ? "text-success animate__animated animate__tada"
              : result === "You Lose!"
              ? "text-danger animate__animated animate__shakeX"
              : "text-secondary animate__animated animate__flash"
          }
        >
          {result}
        </h2>
      </div>

      {/* Chart */}
      <div className="mt-5">
        <Bar data={chartData} />
      </div>

      {/* Game History */}
      {history.length > 0 && (
        <div className="mt-5">
          <h4>Game History</h4>
          <table className={`table ${darkMode ? "table-dark" : "table-light"} table-striped`}>
            <thead>
              <tr>
                <th>#</th>
                <th>Player</th>
                <th>Computer</th>
                <th>Result</th>
              </tr>
            </thead>
            <tbody>
              {history.map((h, i) => (
                <tr key={i}>
                  <td>{i + 1}</td>
                  <td>{h.player}</td>
                  <td>{h.computer}</td>
                  <td>{h.result}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Tip */}
      <p className={`mt-4 p-2 rounded shadow ${darkMode ? "bg-dark text-light" : "bg-light text-dark"}`}>
        💡 Tip: {tip}
      </p>
    </div>
  );
}

export default App;
