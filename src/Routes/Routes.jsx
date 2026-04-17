import React from 'react';

import { createBrowserRouter } from 'react-router';
import TimeLine from '../Pages/TimeLine/TimeLine';
import Stats from '../Pages/Stats/Stats';
import MainPage from '../MainPageLayout/MainPage';
import Home from '../Pages/Home/Home';
import Carddetails from '../Components/CardDetails/Carddetails';
import NotPage from '../Pages/Not Page/NotPage';
const router = createBrowserRouter([
  {
    path:'/',
    Component:MainPage,
    children:[
      {
        index:true,
        Component:Home
      },
      {
        path:'/home/:id',
        Component:Carddetails
      },
      {
        path:'timeline',
        Component:TimeLine
      },
      {
        path:'stats',
        Component:Stats
      }
    
    ],
    errorElement:NotPage
  }
])

export default router;