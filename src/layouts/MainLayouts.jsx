import React, { useEffect, useState } from 'react';
import { Outlet, useNavigation } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import GlobalLoader from '../components/GlobalLoader';

const MainLayouts = () => {
  const navigation = useNavigation();
  const [initialLoading, setInitialLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setInitialLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  const isLoading = initialLoading || navigation.state === 'loading';

  return (
    <div className="relative min-h-screen">
      
      <div
        className="fixed inset-0 z-0 bg-cover bg-center bg-no-repeat opacity-20"
        style={{
          backgroundImage: `url('https://i.ibb.co/XfrrLCh5/Flux-Dev-Minimalist-pencil-sketch-of-a-garden-with-trees-plant-2.jpg')`,
        }}
      ></div>

     
      {isLoading && <GlobalLoader />}

      
      <div className="relative z-10">
        <Navbar />
        <Outlet />
        <Footer />
      </div>
    </div>
  );
};

export default MainLayouts;
