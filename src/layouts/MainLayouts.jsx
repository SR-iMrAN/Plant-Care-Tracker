import React from 'react';
import { Outlet,useNavigation } from 'react-router';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import GlobalLoader from '../components/GlobalLoader';
const MainLayouts = () => {
    const navigation = useNavigation();
  const isLoading = navigation.state === 'loading';
    return (
        <div>
            {isLoading && <GlobalLoader />}
            <Navbar></Navbar>
            <Outlet />
            <Footer></Footer>
        </div>
    );
};

export default MainLayouts;