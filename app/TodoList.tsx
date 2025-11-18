"use client"
import { Button } from '@/components/ui/button'
import { Calendar } from '@/components/ui/calendar'
import { Card } from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'
import { Popover } from '@/components/ui/popover'
import { PopoverContent, PopoverTrigger } from '@radix-ui/react-popover'
import { ScrollArea } from '@radix-ui/react-scroll-area'
import { CalendarIcon } from 'lucide-react'
import { format } from 'path'
import React, { useState } from 'react'

const TodoList = () => {
    const [date,setDate] = useState<Date | undefined >(new Date());
    const [open,setOpen] = useState(false)
  return (
    <div className=''>
        <h1 className='text-lg font-medium'>Todo List</h1>
        
        <Popover open={open} onOpenChange={setOpen} >
            <PopoverTrigger asChild>
                <Button className='w-full'>

                <CalendarIcon/>
                {/* {date ? format(date, "PPP") : <span>Pick a date</span>} */}
                </Button>
            </PopoverTrigger>
            <PopoverContent className='z-10 p-0 w-auto'>
                <Calendar mode="single"
                selected={date}
                onSelect={(date)=>{
                    setDate(date),
                    setOpen(false)
                }}
                />
            </PopoverContent>
        </Popover>
    <ScrollArea className='max-h-[400px] mt-4 overflow-y-auto'>
        <div className='flex flex-col gap-4'>
 <Card className='p-4'>
    <div className='flex items-center gap-4'>
        <Checkbox id='item1' />
        <label htmlFor='item1' className='text-sm text-muted-foreground'>
            Lorem ipsum dolor sit amet consectetur.
        </label>
    </div>
    
 </Card>
 <Card className='p-4'>
    <div className='flex items-center gap-4'>
        <Checkbox id='item1' />
        <label htmlFor='item1' className='text-sm text-muted-foreground'>
            Lorem ipsum dolor sit amet consectetur.
        </label>
    </div>
    
 </Card>
 <Card className='p-4'>
    <div className='flex items-center gap-4'>
        <Checkbox id='item1' />
        <label htmlFor='item1' className='text-sm text-muted-foreground'>
            Lorem ipsum dolor sit amet consectetur.
        </label>
    </div>
    
 </Card>
 <Card className='p-4'>
    <div className='flex items-center gap-4'>
        <Checkbox id='item1' />
        <label htmlFor='item1' className='text-sm text-muted-foreground'>
            Lorem ipsum dolor sit amet consectetur.
        </label>
    </div>
    
 </Card>
 <Card className='p-4'>
    <div className='flex items-center gap-4'>
        <Checkbox id='item1' />
        <label htmlFor='item1' className='text-sm text-muted-foreground'>
            Lorem ipsum dolor sit amet consectetur.
        </label>
    </div>
    
 </Card>
 </div>
    </ScrollArea>
    </div>

  )
}

export default TodoList