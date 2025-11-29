import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css';
import Auth from './pages/Auth'
import LogIn from './pages/LogIn'
import SignUp from './pages/SignUp'
import Root from './pages/Root';
import ListItems from './pages/ListItems';
import AddItem from './pages/AddItem';
import EditItem from './pages/EditItem';
import ShowItem from './pages/ShowItem';


const routes = createBrowserRouter ([
  {
    path : "/" , 
    element : <Auth/>,
    children :[{
      path : "" ,
      element : <LogIn/>
    },
    {
      path : "SignUp" ,
      element : <SignUp/>
    }]
  },
  {
    path : "/dashboard",
    element : <Root/>,
    children : [
      {
      path : "" ,
      element : <ListItems/> ,
      loader : async () =>{
        let response = await fetch("https://dashboard-i552.onrender.com/api/items" , {
          headers : {
            "Authorization" : `Bearer ${localStorage.getItem("token")}`
          }
        })
          if(response.ok) {
            return await response.json()
          }
          throw new Response ("items  not found" , {status : 404})
      }
    },
    {
      path : "additem" ,
      element : <AddItem/>
    },
    {
      path : "edititem/:id" ,
      element : <EditItem/>
    },
    {
      path : "showitem/:id" ,
      element : <ShowItem/>
    }
  ]
  }
])


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={routes} />
  </StrictMode>,
)

