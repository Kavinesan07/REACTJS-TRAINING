
import Navbar from '../components/Narbar'
import Footer from '../components/Footer';
import { useNavigate } from "react-router-dom";


const Home = () => {

    const navigate = useNavigate();
  return (
    <div className='mainhome'>
    <Navbar/>
     <div className="content">
      <h1>Welcome to leftside..!</h1>
      <p>Build something amazing with ReactJS!</p>

      <button className="home-btn" onClick={()=> navigate ("/Login")}>Get Started</button>
     <div className="flex gap-3">
                   
                </div>


      
    </div>
    <Footer/>
 </div>
  )
}

export default Home