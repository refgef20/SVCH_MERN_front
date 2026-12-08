import { Section } from "../ui";
import MenuCard from "./MenuCard";
import Navigation from "./Navigation";

const Footer = () => (
  <Section as="footer" $alternate>
    <MenuCard />
    <Navigation />
  </Section>
);

export default Footer;
