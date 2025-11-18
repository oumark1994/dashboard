import React from 'react'
import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import {
  Sheet,
  SheetTrigger,
} from "@/components/ui/sheet"
import Link from 'next/link'
import { HoverCard, HoverCardContent, HoverCardTrigger } from '@radix-ui/react-hover-card'
import { Badge, BadgeCheck, Candy, Shield } from 'lucide-react'
import { Progress } from '@/components/ui/progress'
import { Button } from '@/components/ui/button'
import EditUser from '@/app/EditUser'
import { Avatar ,AvatarImage} from '@/components/ui/avatar'
import { AvatarFallback } from '@radix-ui/react-avatar'
import AppLineChart from '../AppLineChart'




const SinglePage = () => {
  return (
    <div>
         <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink asChild>
            <Link href="/">Dashboard</Link>
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
      
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink asChild>
            <Link href="users">Users</Link>
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>Oumark</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
    <div className='mt-4 flex flex-col lg:flex-row gap-8'>
        <div className='w-full xl:w-1/3 space-y-6'>
        <div className='bg-primary-foreground p-4 rounded-lg'>
            <h1 className='tex-xl font-semibold'>User Badges</h1>
            <div className='flex gap-4 mt-4'>
                <HoverCard>
                    <HoverCardTrigger>
                        <BadgeCheck size={36} className='rounded-full bg-blue-500/30 border-1 border-blue-500/50 p-2'/>
                    </HoverCardTrigger>
                    <HoverCardContent>
                        <h1 className='font-bold mb-2'>Verified User</h1>
                        <p className='text-sm text-muted-foreground'>This User has been verified by the admin.</p>
                    </HoverCardContent>
                </HoverCard>
                 <HoverCard>
                    <HoverCardTrigger>
                        <Shield size={36} className='rounded-full bg-green-800/30  border-green-800/50 p-2'/>
                    </HoverCardTrigger>
                    <HoverCardContent>
                        <h1 className='font-bold mb-2'>Verified</h1>
                        <p className='text-sm text-muted-foreground'>This User has been verified by the admin.</p>
                    </HoverCardContent>
                </HoverCard>
                 <HoverCard>
                    <HoverCardTrigger>
                        <Candy size={36} className='rounded-full bg-yellow-500/30  border-yellow -500/50 p-2'/>
                    </HoverCardTrigger>
                    <HoverCardContent>
                        <h1 className='font-bold mb-2'>Awarded</h1>
                        <p className='text-sm text-muted-foreground'>This User has been verified by the admin.</p>
                    </HoverCardContent>
                </HoverCard>
            </div>
        </div>
        <div className='bg-primary-foreground p-4 rounded-lg'>
            <div className='flex justify-between items-center'>

            <h1 className='text-xl font-semibold'>User Information</h1>
                <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline">Edit User</Button>
      </SheetTrigger>
      <EditUser/>
    
    </Sheet>
            </div>
            <div className='space-y-4 mt-4'>
                <div className='flex flex-col gap-2 mb-8'>
                    <p>Profile Completion</p>
                    <Progress value={66}/>
                </div>
                <div className='flex items-center gap-2'>
                    <span className='font-bold'>Username:</span>
                    <span>John Doe</span>
                </div>
                 <div className='flex items-center gap-2'>
                    <span className='font-bold'>Email:</span>
                    <span>oumarfilston@gmail.com</span>
                </div>
                 <div className='flex items-center gap-2'>
                    <span className='font-bold'>Phone Number:</span>
                    <span>+23454545604564</span>
                </div>
                 <div className='flex items-center gap-2'>
                    <span className='font-bold'>Location:</span>
                    <span>Ndjamena</span>
                </div>
                 <div className='flex items-center gap-2'>
                    <span className='font-bold'>Role:</span>
                    <span>Admin</span>
                </div>
                </div>
                <p className='text-sm text-muted-foreground mt-4'>Joined on 2025.01.02</p>
            </div>
        </div>
        <div className='w-full xl:w-2/3 space-y-6'>
        <div className='bg-primary-foreground p-4 rounded-lg space-y-6 '>
            <div className='flex items-center gap-2'>
                <Avatar className='size-12' >
                    <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
                    <AvatarFallback>OK</AvatarFallback>
                </Avatar>
                <h1 className='text-xl font-semibold '>Oumark</h1>
            </div>
            <p className='text-sm text-muted-foreground'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Nemo, deserunt, praesentium, nobis consequatur vitae nihil quae odit porro voluptatum magni animi saepe perferendis accusantium ducimus?</p>
        </div>
        <div className='bg-primary-foreground p-4 rounded-lg '>
                        <h1 className='text-xl font-semibold'>User Activity</h1>

            <AppLineChart/>
        </div>
        </div>
    </div>
            </div>

  )
}

export default SinglePage