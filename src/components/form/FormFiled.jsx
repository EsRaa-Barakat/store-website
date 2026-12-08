import { useFormContext } from "react-hook-form"
import Input from "../Ul/Input"

 export default function FormFiled({name,...props}) {

    const{register,formState:{errors}}=useFormContext()
  return (
    <Input error={errors[name]?.message} {...register(name)} {...props}/>
  )
}

