import { Link, NavLink } from "react-router-dom"

import Button from "../components/Ul/Button"
const HeaderLinks=[
    
    {to:"/home",
    label:"Home"
},
{to:"/products",
    label:"products"
},
{to:"/whishList",
label:"WhishList"
}
]

function SideBar({isOpen, onClick}) {
  return (
    <>
   
    
        <nav className={` bg-[#0a504a] absolute left-0 top-full w-full flex-col gap-4 ${isOpen?"flex items-center":"hidden"} md:static md:flex md:w-auto md:flex-row md:gap-6 md:bg-transparent md:p-0`} >
            {HeaderLinks.map((link)=>(
         <NavLink key={link.to} to={link.to}
    className= {({isActive})=>` px-3 py-1  ${isActive? "text-[#96f74c]" :"text-white"}  `}
onClick={ onClick}
         
         >{link.label}</NavLink>
            ))}
     <div>
           <Link to="/login"> <Button text='sign in' /></Link>
         <Link to="/register">   <Button text='sign up' variant="gray"/></Link>

</div>
        </nav>
       
    </>
  )
}

export default SideBar