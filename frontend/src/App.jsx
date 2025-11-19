import './App.css';
import Navbar from './components/Navbar';
import AppRoutes from './routes';

function App() {
  return (
    <div className="app-container">
      <Navbar />
      <main className="app-main">
        <AppRoutes />
      </main>
    </div>
  );
}

export default App;
