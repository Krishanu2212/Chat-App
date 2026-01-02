import { Outlet } from "react-router-dom"


export const Dashboard = () => {
    
    return (
        <div className="bg-black min-h-screen w-screen flex flex-col items-center">
            <div className="w-fit flex text-white p-4 text-4xl">Mini Chat App</div>
            <div className="h-fit w-180 rounded m-24 border-2 border-gray-400">
                <Outlet/>
            </div>
            
        </div>
    )
}