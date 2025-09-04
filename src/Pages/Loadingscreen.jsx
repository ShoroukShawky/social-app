import React from 'react'
import { Spinner } from '@heroui/react'
export default function Loadingscreen() {
  return (
   <div className='flex justify-center items-center h-[80vh]'>
     <Spinner className='' size='lg'/>
   </div>
  )
}
