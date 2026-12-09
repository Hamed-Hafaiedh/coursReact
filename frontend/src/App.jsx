import './App.css'
import Header from './components/Header/header';
import Destinations from './components/Destination/Destinations';
import Reservation from './components/Reservation/Reservation';
import Footer from './components/Footer/footer';

function App() {
  return (
    <div className="app" id="accueil">
      <Header />
      <Destinations />
      <Reservation />
      <Footer />
    </div>
  );
}

export default App;