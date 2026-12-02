// import Content from "./components/Content"
// import Footer from "./components/Footer"
// import Navbar from "./components/Narbar"
import Home from "./pages/Home";
import { Routes, Route } from "react-router-dom";
// import Staredplace from "./pages/Staredplace";
import Login from "./pages/Login";
import Register from "./pages/Register";
// import Dashboard from "./pages/dashboard";
function App() {
  return (
    <Routes>
      <Route path="/" index element={<Home />} />
      {/* <Route path="/Dashboard" element={<Dashboard />} /> */}

      <Route path="/Login" element={<Login />} />
      <Route path="/register" element={<Register />} />
    </Routes>
  );
}

export default App;
