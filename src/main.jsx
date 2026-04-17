import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { RouterProvider } from 'react-router'
import router from './Routes/Routes'
import FriendsProvider from './Context/FriendsProvider'



createRoot(document.getElementById('root')).render(
  <StrictMode>
    <FriendsProvider>
      <RouterProvider router={router}>
        
      </RouterProvider>
    </FriendsProvider>
  </StrictMode>,
)
