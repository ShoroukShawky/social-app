
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './App.css'
import Mainlayout from './Layouts/Mainlayout'
import AuthLayout from './Layouts/AuthLayout'
import ProfilePage from './Pages/ProfilePage'
import NotFoundPage from './Pages/NotFoundPage'
import LoginPage from './Pages/LoginPage'
import RegisterPage from './Pages/RegisterPage'
import FeedPage from './Pages/FeedPage'
import PostDetailsPage from './Pages/PostDetailsPage'
import ProtectedRoute from './ProtectedRoutes/ProtectedRoute'
import ProtectedAuthRoute from './ProtectedRoutes/ProtectedAuthRoute'
export default function App() {
const router = createBrowserRouter([
{
  path :'', element:<AuthLayout/> ,children:[
  {path:'login', element: <ProtectedAuthRoute><LoginPage/></ProtectedAuthRoute>},
  {path:'register', element: <ProtectedAuthRoute><RegisterPage/></ProtectedAuthRoute>},
]
},
{
  path:'', element:<Mainlayout/> , children:[
  {index:true, element: <ProtectedRoute><FeedPage/></ProtectedRoute>},
  {path:'profile', element: <ProfilePage/>},
  {path:'post-details/:id', element:  <PostDetailsPage/>},
  {path:'*', element: <NotFoundPage/>}
]}
])

  return (
    <>
   
   <RouterProvider router={router}/>
    </>
  )
}


