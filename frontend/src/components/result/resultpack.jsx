// 📁 App.jsx

import Result from "./Result.jsx";
import VotingResult from "./result1.jsx";
import "./resultpack.css";

export default function Resultpack() {
  return (
    <div className="app-container">
      <header className="app-header">
        <h1>🗳️ National Election Commission</h1>
        <p>Official Result Portal - 2025</p>
      </header>

      <main>
        {/*<Result />*/}
        <VotingResult />
      </main>
    </div>
  );
}
