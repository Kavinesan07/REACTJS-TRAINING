
import React from 'react';
import { useNavigate } from "react-router-dom";

import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
// import {link} from "react-router-dom";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger
} from '../components/ui/tooltip';
// import Sidebar from '@/components/ui/sidebar';



const Home = () => {




  const navigate = useNavigate();

  return (
    <div className='mainhome'>

      <Navbar />
      <Sidebar />
      

      
      <main className="content text-dark-900 p-8 relative z-0">

        <h1 className="text-3xl font-bold mb-4">
          Welcome to crackpiece
        </h1>

        <p className="text-lg">
          This is a simple collection of rare stones
        </p>

        <Tooltip>
          <TooltipTrigger asChild>
            <button
              className="home-btn mt-5 px-4 py-2"
              onClick={() => navigate("/login")}
            >
              Get Started
            </button>
          </TooltipTrigger>

          <TooltipContent>
            <p>Join with us</p>
          </TooltipContent>
        </Tooltip>

      </main>

    </div>
  );
};

export default Home;
