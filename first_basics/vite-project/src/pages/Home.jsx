
import Navbar from '../components/Narbar'
import Footer from '../components/Footer'
import { useNavigate } from "react-router-dom";

const Home = () => {

    const navigate = useNavigate();
  return (
    <div className='mainhome'>
    <Navbar/>
     <div className="content">
      <h1>Welcome to React</h1>
      <p>Build something amazing with ReactJS!</p>

      <button className="home-btn" onClick={()=> navigate ("/Staredplace")}>Get Started</button>
    </div>
    <Footer/>
 </div>
  )
}

export default Home