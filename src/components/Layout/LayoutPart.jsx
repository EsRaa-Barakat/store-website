import { Outlet } from "react-router-dom"
import Header from "../Header"
import Footer from "../../pages/Footer"
function LayoutPart() {
  return (
    <>
    <Header/>
    <main>
        <Outlet/>
    </main>
    <Footer/>
    </>

    
  )
}

export default LayoutPart