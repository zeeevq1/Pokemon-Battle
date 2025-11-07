import { Outlet } from "react-router";
import { ToastContainer } from "react-toastify";
import Navbar from "../components/UI/Navbar.tsx";
import "react-toastify/dist/ReactToastify.css";
import { PokemonProvider, AuthProvider } from "@/context/index.ts";

const RootLayout = () => {
  return (
    <AuthProvider>
      <ToastContainer position="bottom-left" autoClose={1500} theme="colored" />
      <Navbar />
      <PokemonProvider>
        <Outlet />
      </PokemonProvider>
    </AuthProvider>
  );
};

export default RootLayout;
