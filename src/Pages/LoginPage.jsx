import React, { useState } from 'react'
import { Input } from '@heroui/react'
import { Select } from '@heroui/react'
import { SelectItem } from '@heroui/react'
import { Button } from '@heroui/react'
import {DateInput} from "@heroui/react";
import {CalendarDate, parseDate} from "@internationalized/date";
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { LoginApi } from '../Services/AuthService'
import { useNavigate } from 'react-router-dom'
import { loginScheme } from '../Schema/LoginSchema'
import { Link } from 'react-router-dom'
import AuthContextProvider from '../Context/AuthContext.jsx'
import { authContext } from '../Context/AuthContext.jsx';
import  { useContext } from 'react'

export default function LoginPage() {
    const navigate = useNavigate()
    const[isLoading , setIsLoading] =useState(false)
   const {isLoggend , setIsLoggend} = useContext(authContext)
    const [errMsg, setErrMsg] = useState("")
  
    const {handleSubmit , register ,formState :{errors}} = useForm(
        {
            defaultValues:
            {
              
                email:"",
                password:""
            
            },
            resolver: zodResolver(loginScheme)
        }
    );
    async function handleLogin(formData)
    {
     setErrMsg("")
      setIsLoading(true)
      const data = await LoginApi(formData)
      setIsLoading(false)
      if (data.message == "success")
      {
        localStorage.setItem("token" , data.token)
         navigate("/")
         setIsLoggend(true)
          setTimeout(()=> {},300)
      }
    else {
      setErrMsg(data)
    }}
     
  return <>
   <div className=' bg-gradient-to-br from-slate-950 py-10 to-blue-300 min-h-screen'>
     <div className='max-w-xl py-10 mx-auto rounded-2xl shadow-2xl'>
     <h1 className='text-center text-shadow-lg text-white'>Login</h1>
     <form action="" onSubmit={handleSubmit(handleLogin)} className='flex flex-col py-5 px-5 gap-6'>
    
          <Input isInvalid={Boolean(errors.email?.message)} errorMessage={errors.email?.message}  label="Email" type="email"{...register('email')} />
           <Input isInvalid={Boolean(errors.password?.message)} errorMessage={errors.password?.message}  label="Password" type="password"{...register('password')}/>
          
       <Button isLoading={isLoading} className='bg-sky-700 shadow-lg text-white' type='submit'>Login</Button>
    <div>
         {errMsg&& <p className='text-sm bg-red-200 rounded-md p-2 text-red-900 text-center mt-0'>{errMsg}</p>}
       <Link to="/register" className='text-sky-700 font-bold underline text-shadow-lg'>Create new account</Link>
    </div>
     </form>
    </div>
   </div>
  </>
    }
