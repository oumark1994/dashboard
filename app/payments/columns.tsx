 "use client"
 import {ColumnDef} from "@tanstack/react-table"
 export type Payment = {
    id:string,
    amount:number,
       email:string,
    status:"pending" | "processing" | "success" | "failed"
 }
 export const columns :ColumnDef<Payment>[]=[
   
    {
        accessorKey:"email",
        header:"Email"
    },
   
     {
        accessorKey:"amount",
        header:()=><div className="text-right">Amount</div>,
        cell:({row})=>{
            const amount = parseFloat(row.getValue("amount"));
            const formatted = new Intl.NumberFormat("en-US",{
                style:"currency",
                currency:"USD"
            }).format(amount)
            return <div className="text-right font-medium">{formatted}</div>
        }
        
    },
     {
        accessorKey:"status",
        header:"Status",
    },
 ]