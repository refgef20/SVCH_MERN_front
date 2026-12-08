import Appoint from "../components/App&Orders/Apponts";
import { Section, Title } from "../components/ui";

const AppoinOrders = () => {
  return (
    <Section $alternate>
      <Title>Мои записи</Title>
      <Appoint />
    </Section>
  );
};

export default AppoinOrders;
