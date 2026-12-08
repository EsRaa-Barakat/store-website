import { useState } from "react"
import { SlMenu } from "react-icons/sl";
import { AiOutlineClose } from "react-icons/ai";
import SideBar from "../Features/SideBar";


function Header() {

    const [isOpen,setIsOpen]=useState(false)
  return (


    <>
    <header className="bg-[#0a504a] text-white relative flex items-center justify-around px-3 py-4">
    <span className=" block md:hidden font-bold text-4xl px-2  shadow-sm rounded-sm " onClick={()=>setIsOpen(!isOpen)} >{isOpen? <AiOutlineClose /> :<SlMenu/>}</span>
        <p>log</p>
        <SideBar isOpen={isOpen} onClick={()=>setIsOpen(false)}/>
    </header>
    </>
  )
}

export default Header