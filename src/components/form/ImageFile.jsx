import {  useController } from "react-hook-form";
import ImageUpload from "../Ul/ImageUpload";
export default function ImageField({name,...props}){
    const{field:{value,onChange},fieldState:{error}}=useController({name,defaultValue:[]})

    const files= value ?? [];
    const handelSelect=(newFiles)=> onChange([...files,...newFiles])
    
    // const{register,formState:{errors}}=useFormContext()
    return <ImageUpload files={files}  onSelect={handelSelect} error={error?.message} {...props}/>

}