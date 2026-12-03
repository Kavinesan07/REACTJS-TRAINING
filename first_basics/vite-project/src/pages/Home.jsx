import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useNavigate } from "react-router-dom";

import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
  TooltipProvider
} from "@/components/ui/tooltip";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className='mainhome'>
      <Navbar />

      <div className="content">
        <h1>Welcome to leftside..!</h1>
        <p>Build something amazing with ReactJS!</p>

        <TooltipProvider className="tooltip-provider mt-5">
          <Tooltip className= "mt-5 bg-blue-500 text-white" >
            <TooltipTrigger asChild>
              <button
                className="home-btn mt-5"
                onClick={() => navigate("/Login")}
              >
                Get Started
              </button>
            </TooltipTrigger>

            <TooltipContent>
              <p>Join with us</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>

      </div>

      <Footer />
    </div>
  );
};

export default Home;