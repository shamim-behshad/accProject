import '@fortawesome/fontawesome-free/css/all.min.css';

import './App.css';
import Navigation from './Components/Navigation';
import Hero from './Components/Hero';
import About from './Components/card/About';
import Explain from './Components/Explain';


function App() {
  return (
    <>
      <Navigation />
      <Hero />
      <About />
      <Explain />
    </>
  );
}

export default App;
