import "./css/App.css";
import { Routes, Route } from "react-router-dom";
import HomePage from "@/pages/HomePage";
import FavoritePage from "@/pages/FavoritePage";
import NavBar from "@/components/Navbar";
import { MovieProvider } from "@/contexts/MovieContext";

function App() {
  return (
    <MovieProvider>
      <NavBar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/favorites" element={<FavoritePage />} />
        </Routes>
      </main>
    </MovieProvider>
  );
}

export default App;
