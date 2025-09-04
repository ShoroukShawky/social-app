import React, { useState } from 'react'
import { Input } from '@heroui/react'
import { Select } from '@heroui/react'
import { SelectItem } from '@heroui/react'
import { Button } from '@heroui/react'
import {DateInput} from "@heroui/react";
import {CalendarDate, parseDate} from "@internationalized/date";
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { RegisterApi } from '../Services/AuthService'
import { useNavigate } from 'react-router-dom'
import { registerScheme } from '../Schema/RegisterSchema'
import { Link } from 'react-router-dom'

export default function RegisterPage() {
    const navigate = useNavigate()
    const[isLoading , setIsLoading] =useState(false)
    const [errMsg, setErrMsg] = useState("")
     const [successMsg, setSuccessMsg] = useState("")

    const {handleSubmit , register ,formState :{errors} ,reset} = useForm(
        {
            defaultValues:
            {
                name: "",
                email:"",
                password:"",
                rePassword:"",
                dateOfBirth:"",
                gender:""
            },
            resolver: zodResolver(registerScheme)
        }
    );
    async function handleRegister(formData)
    {
     setErrMsg("")
     setSuccessMsg("")
      setIsLoading(true)
      const data = await RegisterApi(formData)
      setIsLoading(false)
      if (data.error)
      {setErrMsg(data)
    }
    else {
        reset()
       setSuccessMsg(data.message)
       setTimeout(()=>
    {
        navigate("/login")
    },300)
    }
      console.log(data)
    }
  return <>
   <div className=' bg-gradient-to-br from-slate-950 py-10 to-blue-300 min-h-screen'>
     <div className='max-w-xl py-10 mx-auto rounded-2xl shadow-2xl'>
     <h1 className='text-center text-shadow-lg text-white'>Register</h1>
     <form action="" onSubmit={handleSubmit(handleRegister)} className='flex flex-col py-5 px-5 gap-6'>
         <Input isInvalid={Boolean(errors.name?.message)} errorMessage={errors.name?.message}  label="Name" type="name" {...register('name')}/>
          <Input isInvalid={Boolean(errors.email?.message)} errorMessage={errors.email?.message}  label="Email" type="email"{...register('email')} />
           <Input isInvalid={Boolean(errors.password?.message)} errorMessage={errors.password?.message}  label="Password" type="password"{...register('password')}/>
            <Input isInvalid={Boolean(errors.rePassword?.message)} errorMessage={errors.rePassword?.message}  label="Confirm Password" type="password"{...register('rePassword')} />
          <Input isInvalid={Boolean(errors.dateOfBirth?.message)} errorMessage={errors.dateOfBirth?.message} label={"Birth date"} type ="date" {...register('dateOfBirth')}/>
         <Select isInvalid={Boolean(errors.gender?.message)} errorMessage={errors.gender?.message}  className='' label="Gender" {...register('gender')}>
          <SelectItem key={'male'}>Male</SelectItem>
           <SelectItem key={'female'}>Female</SelectItem>
      </Select>
       <Button isLoading={isLoading} className='bg-sky-700 shadow-lg text-white' type='submit'>Register</Button>
    <div>
         {errMsg&& <p className='text-sm bg-red-200 rounded-md p-2 text-red-900 text-center mt-0'>{errMsg}</p>}
         {successMsg && <p className='text-sm bg-green-200 rounded-md p-2 text-green-900 text-center mt-0'>{successMsg}</p>}
        <p className='font-bold'> You already have an account? <Link to="/login" className='text-sky-900  underline text-shadow-lg'> Login</Link></p> 
    </div>
     </form>
    </div>
   </div>
  </>
}
