import "./App.css";
import logo from "./helo-logo.svg";

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import PokemonList from "./components/PokemonList";
import PokemonDetail from "./components/PokemonDetail";

function App() {
  return (
    <Router>
      <div className="App">
        <header className="App-header">
          <img src={logo} className="App-logo" alt="logo" />
          <code>&lt;Helo kodtest /&gt;</code>
        </header>

        <main style={{ padding: "20px" }}>
          <Routes>
            <Route path="/" element={<PokemonList />} />
            <Route path="/pokemon/:name" element={<PokemonDetail />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
