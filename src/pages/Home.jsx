import react from "react";
import { Link } from "react-router-dom";
import Header from "../components/Header";
import Hero from "../components/Hero";
import Services from "../components/Services";
import Booking from "../components/Booking";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import "../styles/Home.css";


const Home = () => {
    return (<>
        <Header />
        <Hero />
        <Services />
        <Booking />
        <Contact />
        <Footer />
    </>);
};

export default Home;