
// import Content from "./components/Content"
// import Footer from "./components/Footer"
// import Navbar from "./components/Narbar"
import Home from "./pages/Home"
import { Routes, Route } from "react-router-dom";
import Staredplace from "./pages/Staredplace";


function App() {




  

  return (
   
  
    <Routes>
      <Route path="/" index element={<Home/>} />

      <Route path= "/Staredplace" element ={<Staredplace/>}/>

    </Routes>
   
  )
}

export default App
