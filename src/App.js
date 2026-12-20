import logo from './logo (1).png';
import './App.css';
import Dictionary from './Dictionary';

export default function App() {
  return (
    <div className="App">
      <div className="container">
        <header className="App-header">
          <img src={logo} 
          className="App-logo img-fluid"
           alt="logo" />
           <h1 className="App-title">Dictionary</h1>
        </header>
        <main>
          <Dictionary />
        </main>
        <footer className="App-footer text-center">
            <small>Coded by Karabo Lesapo</small>
          </footer>
      </div>      
    </div>
  );
}
