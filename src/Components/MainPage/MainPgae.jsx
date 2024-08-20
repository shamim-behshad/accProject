import Navigation from "./Navigation";
import Hero from "./Hero";
import About from "./card/About";
import Explain from "./Explain";
import DetailsCard from "./DetailSection/Details"
import UserReviews from "./Reviews/UserReviews"
import Footer from "./Footer";

const MainPage = () => {
    return (
        <>
            <Navigation />
            <Hero />
            <About />
            <Explain />
            <DetailsCard />
            <UserReviews />
            <Footer />
        </>
    )

};

export default MainPage;