import { Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar.jsx";
import Home from "./pages/Home.jsx";
import Categoria from "./pages/Categoria.jsx";
import Admin from "./pages/Admin.jsx";

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/categoria/:slug" element={<Categoria />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="*" element={<p style={{ padding: 40 }}>Página não encontrada.</p>} />
      </Routes>
    </>
  );
}
