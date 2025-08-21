import { BrowserRouter, Routes, Route } from "react-router";
import './App.css'
import Home from "./Pages/Home/Home";
import Cadastro from "./Pages/Clientes/Cadastro";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Cadastro" element={<Cadastro />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
