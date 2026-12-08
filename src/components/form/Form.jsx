 import { zodResolver } from "@hookform/resolvers/zod"
import { useForm,FormProvider } from "react-hook-form"
function Form({children,className='',onSubmit,title ,schema,defaultValues}) {
    const methods= useForm({
      resolver:zodResolver(schema),
     mode:onchange,
     defaultValues,

      

    })


  return (
    <>
    <FormProvider {...methods}>
        <form onSubmit={methods.handleSubmit(onSubmit)} className={`flex flex-col  gap-4 shadow-xl w-full max-w-md max-h-[90vh] overflow-y-hidden rounded-xl bg-white p-4 sm:p-6 ${className}`}>

            <h2 className="sm:text-3xl font-semibold p-3 text-center  text-sm">{title}</h2>
            {children}

        </form>

    </FormProvider>
    
    </>
  )
}

export default Form