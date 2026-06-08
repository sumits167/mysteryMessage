"use client"

import React from 'react'
import Link from 'next/link'
import { useSession,signOut} from 'next-auth/react'
import {User} from "next-auth"
import { Button } from './ui/button'
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item"
import { useRouter } from 'next/navigation'

const Navbar = () => {

    const {data:session}=useSession();

    const user:User=session?.user as User;

    const router=useRouter();


  return (
   <nav className='p-4 md:p-6 shadow-md'>

 <div className="flex w-full flex-col gap-6 flex-wrap">
      <Item variant="outline">
        <ItemContent>
          <ItemTitle><a href='#'>Mystery Message</a>
</ItemTitle>
        
        </ItemContent>
        <ItemActions>




 {
            session?(
              <>
                <span className='mr-4'>Welcome,{user?.username||user?.email}</span>
                <Button variant="outline" size="sm" className='w-14 md:w-auto' onClick={()=>{signOut(),router.replace("/")}}>Logout</Button>
              </>
            ):(
                <Link href="/sign-in">
                    <Button 
                    variant="outline" size="sm"
                    className='w-14 md:w-auto'>
                        Login
                    </Button>
                </Link>

            )
        }


          {/* <Button variant="outline" size="sm">
            Action
          </Button> */}
        </ItemActions>
      </Item>
   
    </div>


    
    {/* <div className=''>
        <a href='#'>Mystery Message</a>
        {
            session?(
              <>
                <span className='mr-4'>Welcome,{user?.username||user?.email}</span>
                <Button className='w-full md:w-auto' onClick={()=>signOut()}>Logout</Button>
              </>
            ):(
                <Link href="/sign-in">
                    <Button className='w-full md:w-auto'>
                        Login
                    </Button>
                </Link>

            )
        }
    </div> */}

   </nav>
  )
}

export default Navbar