import {
  createBrowserRouter,
  RouterProvider,
} from "react-router";



import React from 'react';

import MainLayouts from './../layouts/MainLayouts';
import errorpage from './../errorpage/errorpage';
import Home from './../pages/Home';
import AllPlants from './../pages/AllPlants';
import AddPlant from './../pages/AddPlant';
import MyPlants from './../pages/MyPlants';
import Terms from './../pages/Terms';
import Privacy from './../pages/Privacy';
import PlantDetails from './../pages/PlantDetails';




 




const router = createBrowserRouter([
  {
    path: "/",
    element:<MainLayouts></MainLayouts>,
    errorElement:<errorpage></errorpage>, 
    children: [
      {
        index: true,
        element: <Home></Home>,
      },
      {
path: "/all-plants",
element: <AllPlants></AllPlants>,

      },

   {
path: "/add-plants",
element: <AddPlant></AddPlant>,

      },
         {
path: "/my-plants",
element: <MyPlants></MyPlants>,

      },
{
  path:"/terms",
  element: <Terms></Terms>
},
{
  path:"/privacy",
  element: <Privacy></Privacy>
},
 {
        path: "/plants/:id", 
        element: <PlantDetails></PlantDetails>,
        
      },





    ],
  },
]);

export default router;