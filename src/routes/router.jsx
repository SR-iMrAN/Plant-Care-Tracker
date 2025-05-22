import React from 'react';

import MainLayouts from './../layouts/MainLayouts';
import errorpage from './../errorpage/errorpage';
import Home from './../pages/Home';

import {
  createBrowserRouter,
  RouterProvider,
} from "react-router";



 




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
      









    ],
  },
]);

export default router;