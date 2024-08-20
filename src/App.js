import '@fortawesome/fontawesome-free/css/all.min.css';

import './App.css';
import Navigation from './Components/MainPage/Navigation';
import Hero from './Components/MainPage/Hero';
import About from './Components/MainPage/card/About';
import Explain from './Components/MainPage/Explain';
import DetailsCard from './Components/MainPage/DetailSection/Details';
import UserReviews from './Components/MainPage/Reviews/UserReviews';
import Footer from './Components/MainPage/Footer';
import PassRecovery from './Components/LoginSystem/PasswordRecovery';


function App() {
  return (
    <>
      {/* <Navigation />
      <Hero />
      <About />
      <Explain />
      <DetailsCard />
      <UserReviews />
      <Footer /> */}
      <PassRecovery />
    </>
  );
}

export default App;
