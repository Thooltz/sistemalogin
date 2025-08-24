import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import Home from "../pages/Home";
import ItemForm from "../pages/ItemForm";
import Signin from "../pages/Signin";
import Signup from "../pages/Signup";
import useAuth from "../hooks/useAuth";

const Private = ({ Item }) => {
  const { signed } = useAuth();
  // funciona se 'signed' for boolean ou número
  const isSigned = typeof signed === "boolean" ? signed : signed > 0;
  return isSigned ? <Item /> : <Signin />;
};

export default function RoutesApp() {
  return (
    <BrowserRouter>
      <Routes>
        {/* PRIVADAS */}
        <Route path="/home" element={<Private Item={Home} />} />
        <Route path="/home/novo" element={<Private Item={ItemForm} />} />
        <Route path="/home/editar/:id" element={<Private Item={ItemForm} />} />

        {/* PÚBLICAS */}
        <Route path="/" element={<Signin />} />
        <Route path="/signup" element={<Signup />} />

        {/* FALLBACK */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
