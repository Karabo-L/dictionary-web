import logo from "./logo (1).png";
import "./App.css";
import Dictionary from "./Dictionary";

export default function App() {
  return (
    <div className="App">
      <div className="container">
        <header className="App-header">
          <img src={logo} className="App-logo img-fluid" alt="logo" />
          <h1 className="App-title">Dictionary</h1>
        </header>
        <main>
          <Dictionary />
        </main>
        <footer className="App-footer">
          <small>Coded by <a href="https://https://github.com/Karabo-L" target="_blank" rel="noopener noreferrer">Karabo Lesapo</a> and is <a href="https://github.com/Karabo-L/dictionary-web" target="_blank" rel="noopener noreferrer">open-source on GitHub</a> hosted on Netlify</small>
        </footer>
      </div>
    </div>
  );
}