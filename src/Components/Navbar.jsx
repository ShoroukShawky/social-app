import React, { useContext } from 'react'
import {Navbar as HeroNavbar, NavbarBrand, NavbarContent, NavbarItem, Link, Button} from "@heroui/react";
import { useNavigate } from 'react-router-dom';
import AuthContextProvider from '../Context/AuthContext.jsx'
import { authContext } from '../Context/AuthContext.jsx';


export default function Navbar() {

    const {isLoggend , setIsLoggend } = useContext(authContext)

     const navigate = useNavigate()
    function signOut()
    {
       localStorage.removeItem("token")
        setIsLoggend(false)
      
        navigate("/login")
    }
  return <>
   <HeroNavbar>
           <NavbarContent className="hidden sm:flex gap-4" justify="center">
      </NavbarContent>
      <NavbarContent justify="end">
        {
            isLoggend ?
          
             <NavbarItem>
          <Button onPress={signOut}  color="danger" variant="flat">
            Sign Out
          </Button>
        </NavbarItem>
        :
        <>
           <NavbarItem className="flex">
          <Button  color="default"  variant="flat">
          Login
          </Button>
        </NavbarItem>
         <NavbarItem className="flex">
          <Button  color="default" variant="flat">
            Sign Up
          </Button>
        </NavbarItem>
          </>
        }
      
       
      </NavbarContent>
    </HeroNavbar>
  </>
}

