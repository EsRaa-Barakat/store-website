const variants = {
  primary: "bg-blue-500 hover:bg-blue-600 text-white",
  danger: "bg-red-500 hover:bg-red-600 text-white",
  green:"bg-[#0a504a] hover:bg-[#073c37] text-white",
  palegreen:"bg-[#96f74c]  ",
gray: "bg-gray-500 hover:bg-gray-600 text-white",

  outline: " border border-gray-300 hover:bg-gray-100 text-gray-800",
};
function Button({ text, variant = "primary", className = "",icon,
    type="button",onClick,
}) {
  return (
    <button className={` rounded-md px-4 py-3 ${variants[variant]} ${className}` }  onClick={onClick} type={type}> {icon}{text}</button>
  );
}

export default Button;
