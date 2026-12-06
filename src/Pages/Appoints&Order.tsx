import Appoint from "../components/App&Orders/Apponts";
import "../components/App&Orders/app&ord.css";

const AppoinOrders = () => {
  return (
    <div
      className="orders-container"
      style={{
        padding: "40px 20px",
        maxWidth: "1200px",
        margin: "0 auto",
        color: "#fff",
      }}
    >
      <h2>Мои записи и заказы</h2>
      <Appoint />
    </div>
  );
};
export default AppoinOrders;
