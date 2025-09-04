import React from 'react'
import { Dropdown } from '@heroui/react'
import { DropdownItem } from '@heroui/react'
import { DropdownTrigger } from '@heroui/react'
import { DropdownMenu } from '@heroui/react'


export default function CardDropdown({onOpen , setUpdateMode}) {
  return <>
   <Dropdown>
        <DropdownTrigger>
        <svg  className="w-16 cursor-pointer"  xmlns="http://www.w3.org/2000/svg"  width="27"  height="27"  viewBox="0 0 24 24"  fill="none"  stroke="#b0b0b0"  strokeWidth="2"  strokeLinecap="square"  strokeLinejoin="round" >
              <circle cx="12" cy="12" r="1"></circle>
              <circle cx="19" cy="12" r="1"></circle>
              <circle cx="5" cy="12" r="1"></circle>
            </svg>
      </DropdownTrigger>
      <DropdownMenu aria-label="Static Actions">
        <DropdownItem onPress={()=> setUpdateMode(true)} key="new">Edit</DropdownItem>
        <DropdownItem onPress={onOpen} key="delete" className="text-danger" color="danger">
          Delete
        </DropdownItem>
      </DropdownMenu>
    </Dropdown>
  </>
}
