import '@fortawesome/fontawesome-free/css/all.min.css';

import './App.css';
import Navigation from './Components/Navigation';
import Hero from './Components/Hero';
import About from './Components/card/About';
import Explain from './Components/Explain';
import DetailsCard from './Components/DetailSection/Details';


function App() {
  return (
    <>
      <Navigation />
      <Hero />
      <About />
      <Explain />
      <DetailsCard />
    </>
  );
}

export default App;
