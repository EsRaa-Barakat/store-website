import { forwardRef } from "react";

const Input = forwardRef(function Input(
  { label, error, className = "", ...prpos },
  ref,
) {
  return (
    <>
      <div className="flex felx-col gap-1">
        {label && (
          <label className="text-sm font-medium text-gray-700 py-2">{label}</label>
        )}
        <input
        ref={ref}
          className={`  h-12 w-full my-2 rounded-md p-2 sm:py-2 bg-slate-200 border px-3 py-2 outline-none transition focus:ring-2 ${error ? "border-red-500 focus:ring-red-200" 
            : "border-gray-300 focus:ring-blue-200"}${className} `}
            {...prpos}
        />
       
      </div>
       {error &&   
        <p className="text-sm text-red-500">{error}</p>
        }
    </>
  );
});

export default Input;
