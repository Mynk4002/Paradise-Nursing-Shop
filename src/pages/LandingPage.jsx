import React from 'react';
import { useNavigate } from 'react-router-dom';

// Landing page content
const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="landing"
         style={{
           backgroundImage: "url('https://images.unsplash.com/photo-1506744038136-46273834b3fb?fit=crop&w=1200&q=80')"
         }}
    >
      <div className="overlay">
        <h1 className="company-name">Paradise Nursery</h1>
        <p className="company-desc">
          Welcome to Paradise Nursery – your online destination for premium houseplants. 
          Transform your home into a green oasis with our healthy and beautiful plants. 
          Shop today and discover the paradise within your home!
        </p>
        <button className="get-started-btn" onClick={() => navigate('/products')}>
          Get Started
        </button>
      </div>
    </div>
  );
};

export default LandingPage;
