import { useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Header from "./components/Header/header.tsx";
import Footer from "./components/Footer/Footer.jsx";
import HomePage from "./Pages/Home.jsx";
import Error from "./Pages/Error.js";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import GlodStyles from "./styles/GlobalStyles.js";
import AppoinOrders from "./Pages/Appoints&Order.tsx";
import { useTranslation } from "react-i18next";

const theme = createTheme({
  typography: {
    fontFamily: '"Vera Humana","Circe", sans-serif',
  },
});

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
  { photo: "src/assets/images/work1.jpg" },
  { photo: "src/assets/images/work2.jpg" },
  { photo: "src/assets/images/work3.jpg" },
  { photo: "src/assets/images/work4.jpg" },
  { photo: "src/assets/images/work5.jpg" },
  { photo: "src/assets/images/work6.png" },
];

function App() {
  return (
    <ThemeProvider theme={theme}>
      <BrowserRouter>
        <GlodStyles />
        <Header />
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
