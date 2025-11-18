import Image from "next/image";
import AppBarChart from "./AppBarChart";
import AppAreaChart from "./AppAreaChart";
import { AppPieChart } from "./AppPieChart";
import TodoList from "./TodoList";

export default function Home() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 2xl:grid-cols-4 gap-4">
      <div className="bg-primary-foreground p-4 rounded-lg lg:col-span-2 2xl:col-span-2">
        <AppBarChart/>
      </div>
     <div className="bg-primary-foreground p-4 round-lg">
      <TodoList/>
     </div>
     <div className="bg-primary-foreground p-4 round-lg">
      <AppPieChart/>
     </div>
     <div className="bg-primary-foreground p-4 round-lg"><TodoList/></div>
     <div className="bg-primary-foreground p-4 rounded-lg lg:col-span-1 2xl:col-span-2">
      <AppAreaChart/>
     </div>


     </div>
      
  );
}
