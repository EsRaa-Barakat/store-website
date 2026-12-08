import { Link } from "react-router-dom"
import Form from "../components/form/Form"
import FormFiled from "../components/form/FormFiled"
import Button from "../components/Ul/Button"
import { logInSchema } from "../Schemas/AuthSchema"
import { useAuth } from "../Context/AuthContext"
function Login() {
const {loginContext}=useAuth()
  const handelLogin=(data)=>{
    loginContext(data)
    
  }
  return (
    <>

    <div className="flex justify-center my-5 px-2 md:px-0">
    <Form schema={logInSchema} title="Log in" className="sm:px-4" onSubmit={handelLogin} >
      <FormFiled name="email"/>
        <FormFiled name="password"/>
        <Link to="/forgot-password"> forget Password?</Link>
       <span>create an account  <Link to="/register" className="text-blue-500"> Sign up </Link> </span> 
        <Button text="Log in" type="submit" />

    </Form>
    </div>
    </>
  )
}

export default Login