import { useEffect, useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Header from "./components/Header/header.tsx";
import Footer from "./components/Footer/Footer.jsx";
import HomePage from "./Pages/Home.jsx";
import Error from "./Pages/Error.js";
import { ThemeProvider } from "styled-components";
import { darkTheme, lightTheme } from "./styles/theme.js";
import GlobalStyles from "./styles/GlobalStyles.js";
import AppoinOrders from "./Pages/Appoints&Order.tsx";
import work1 from "./assets/images/work1.jpg";
import work2 from "./assets/images/work2.jpg";
import work3 from "./assets/images/work3.jpg";
import work4 from "./assets/images/work4.jpg";
import work5 from "./assets/images/work5.jpg";
import work6 from "./assets/images/work6.png";

export interface FavorItem {
  favor: string;
  description: string;
}
export interface Favors {
  favors: FavorItem[];
}
export interface MasterItem {
  name: string;
  role: string;
  specialty: string;
  experience: string;
  price: string;
  photo: string;
}

export interface WorkItem {
  photo: string;
}

const favors: FavorItem[] = [
  {
    favor: "main.haircut",
    description: "main.desc_haircut",
  },
  {
    favor: "main.styling",
    description: "main.desc_styling",
  },
  {
    favor: "main.coloring",
    description: "main.desc_coloring",
  },
  {
    favor: "main.care",
    description: "main.desc_care",
  },
];

const works: WorkItem[] = [
  { photo: work1 },
  { photo: work2 },
  { photo: work3 },
  { photo: work4 },
  { photo: work5 },
  { photo: work6 },
];

function App() {
  const [dark, setDark] = useState(
    () => localStorage.getItem("theme") !== "light",
  );
  const theme = dark ? darkTheme : lightTheme;

  useEffect(() => {
    localStorage.setItem("theme", theme.type);
  }, [theme]);

  return (
    <ThemeProvider theme={theme}>
      <BrowserRouter>
        <GlobalStyles />
        <Header toggleTheme={() => setDark((prev) => !prev)} />
        <main>
          <Routes>
            <Route
              path="/"
              element={<HomePage favors={favors} works={works} />}
            />

            <Route path="/orders" element={<AppoinOrders />} />
            <Route path="*" element={<Error />} />
          </Routes>
        </main>
        <Footer />
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
