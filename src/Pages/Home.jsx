import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import HeroSection from "../components/HeroSection/heroSection.jsx";
import Favor from "../components/Favor/Favor.jsx";
import Masters from "../components/Masters/Masters.tsx";
import Reviews from "../components/Reviews/Reviews.jsx";
import OurWorks from "../components/OurWorks/OurWorks.tsx";

const HomePage = (props) => {
  const { hash, key } = useLocation();

  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [hash, key]);

  return (
    <>
      <HeroSection />
      <Favor favors={props.favors} />
      <Masters />
      <Reviews />
      <OurWorks works={props.works} />
    </>
  );
};
export default HomePage;
