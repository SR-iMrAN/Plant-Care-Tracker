import React from 'react';
import { Link, useRouteError } from 'react-router';


const Errorpage = () => {
  const error = useRouteError();
  console.error(error);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-6">
    
<div className="w-full h-[400px] md:h-[500px] flex items-center justify-center">
          <img
            src="https://i.ibb.co/fVgYZWqG/Flux-Dev-A-cozy-and-modern-404-Not-Found-page-illustration-A-w-3.jpg"
            alt="404 - Page Not Found"
            className="w-full h-full object-contain"
          />
        </div>
     
      <p className="text-lg text-gray-600 mb-6 mt-6 text-center max-w-md">
        Oops! The page you’re looking for doesn’t exist.
      </p>
      <Link
        to="/"
        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md transition"
      >
        Go Back Home
      </Link>
    </div>
  );
};


export default Errorpage;