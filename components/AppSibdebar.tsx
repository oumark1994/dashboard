import { Calendar, ChevronUp, Inbox, Search, Settings, User2,Home, Space, ChevronDown, Projector } from 'lucide-react'
import React from 'react'
import { Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarSeparator } from './ui/sidebar'
import Link from 'next/link'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@radix-ui/react-dropdown-menu'
import { Span } from 'next/dist/trace'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@radix-ui/react-collapsible'

const AppSibdebar = () => {
    const items = [
      { id:1,
          title:"Home",
          url:"/",
          icon:Home,
         
      },
       {
         id:2,
          title:"Inbox",
          url:"#",
          icon:Inbox
      },
      {
         id:3,

          title:"Inbox",
          url:"#",
          icon:Inbox
      },
      {
         id:4,
          title:"Calendar",
          url:"#",
          icon:Calendar
      },
      {
         id:5,
          title:"Search",
          url:"#",
          icon:Search
      },
      {
         id:6,
          title:"Settings",
          url:"#",
          icon:Settings
      }
    ]
  return (
    <Sidebar collapsible='icon'>
        <SidebarHeader className='py-3'>
            <SidebarMenu>
                <SidebarMenuItem>
                    <SidebarMenuButton asChild>
                        <h3>KollaTec</h3>
                    </SidebarMenuButton>
                </SidebarMenuItem>
            </SidebarMenu>
        </SidebarHeader>
        <SidebarSeparator/>
        <SidebarContent>
            <SidebarGroup>
                <SidebarGroupContent>
                    <SidebarMenu>
                        {items.map((item)=>(
                            <SidebarMenuItem key={item.id}>
                                <SidebarMenuButton asChild>
                                    <Link href={item.url}>
                                    <item.icon/>
                                    <span>{item.title}</span>
                                    </Link>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                        ))}
                    </SidebarMenu>
                </SidebarGroupContent>
            </SidebarGroup >
            <Collapsible defaultOpen className='group/collapsible'>
            <SidebarGroup>
                <SidebarGroupLabel asChild> 
                    <CollapsibleTrigger>
                    Collapsiblegroup 
                    <ChevronDown className='ml-auto transition-transform group-data-[state=open]/collapsible:rotate-180' />

                    </CollapsibleTrigger>
                </SidebarGroupLabel>
                <CollapsibleContent>
                <SidebarGroupContent>
                    <SidebarMenu>
                        <SidebarMenuItem>
                            <SidebarMenuButton asChild>
                                <Link href="#">
                                <Projector/>
                                See All projects
                                </Link>
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                         <SidebarMenuItem>
                            <SidebarMenuButton asChild>
                                <Link href="#">
                                <Projector/>
Add Projects                                </Link>
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                    </SidebarMenu>
                </SidebarGroupContent>
                </CollapsibleContent>
            </SidebarGroup>
            </Collapsible>
        </SidebarContent>
        <SidebarSeparator/>
        <SidebarFooter>
            <SidebarMenu>
                <SidebarMenuItem>
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <SidebarMenuButton>
                                <User2/> John Doe <ChevronUp className='ml-auto'/>
                            </SidebarMenuButton>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align='end'>
                            <DropdownMenuItem>Account</DropdownMenuItem>
                            <DropdownMenuItem>Setting</DropdownMenuItem>
                            <DropdownMenuItem>Sign out</DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </SidebarMenuItem>
            </SidebarMenu>
        </SidebarFooter>
    </Sidebar>
  )
}

export default AppSibdebar