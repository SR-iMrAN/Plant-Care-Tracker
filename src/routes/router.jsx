import {
  createBrowserRouter,
  RouterProvider,
} from "react-router";



import React from 'react';
import PrivateRoute from "../provider/PrivateRoute";
import MainLayouts from './../layouts/MainLayouts';
import Errorpage from '../errorpage/Errorpage';
import Home from './../pages/Home';
import AllPlants from './../pages/AllPlants';
import AddPlant from './../pages/AddPlant';
import MyPlants from './../pages/MyPlants';
import Terms from './../pages/Terms';
import Privacy from './../pages/Privacy';
import PlantDetails from './../pages/PlantDetails';
import Authenic from "../Authentic/Authenic";
import Login from './../pages/Login/Login';
import Register from "../pages/Register/Register";
import ForgotPassword from './../pages/ForgotPassword/ForgotPassword';
import UpdatePlant from "../pages/UpdatePlant";



 




const router = createBrowserRouter([
  {
    path: "/",
    element:<MainLayouts></MainLayouts>,
    errorElement:<Errorpage></Errorpage>, 
    children: [
      {
        index: true,
        element: <Home></Home>,
      },
      {
        path: "/auth",
        element: <Authenic></Authenic>, 
        children: [
          {
            path: "login",
            element: <Login></Login>,
      },
      {
        path: "register",
        element : <Register></Register>
      },
      {
        path: "forgot-password",
        element: <ForgotPassword></ForgotPassword>,
      },
    ]
  },
      {
path: "/all-plants",
element: <PrivateRoute> <AllPlants></AllPlants> </PrivateRoute> 


      },

   {
path: "/add-plants",
element: <PrivateRoute> <AddPlant></AddPlant> </PrivateRoute>  

      },
         {
path: "/my-plants",
element: <PrivateRoute> <MyPlants></MyPlants> </PrivateRoute>  

      },
       {
        path: "/plants/update/:id", 
        element: <PrivateRoute><UpdatePlant></UpdatePlant> </PrivateRoute>,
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
        element:<PrivateRoute><PlantDetails></PlantDetails></PrivateRoute>  ,
        
      },





    ],
  },
]);

export default router;