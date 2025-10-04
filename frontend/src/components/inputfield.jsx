import React from 'react'

const InputField = ({type , placeholder }) =>{
  return (
   
      <input type={type} placeholder= {placeholder} className="w-full rounded-full border p-3 border-gray-700 focus:outline-none  text-gray-700" />
  )
}
export default InputField ;