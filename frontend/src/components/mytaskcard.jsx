import React from 'react'

const BASE_URL = "http://localhost:5000";

const MyTaskCard = ({
    id,
    image,
    title,
    status,
    description,
    location,
    date,
    category, 
    onEdit,
    onDelete
}) => {
  return (
    <div className='bg-white min-h-[250px] flex flex-col md:flex-row shadow-2xl overflow-hidden rounded-md m-2 transition-transform hover:scale-105 border-r-2  border-zinc-400 ' >
      <img src={image ? `${BASE_URL}${image}` : "/default.jpg"} alt={title} className="object-cover h-full md:w-72 " />
      <div className= "p-6 flex-1 flex flex-col "> 
        
         <div className="flex flex-row justify-items-start items-center mt-2 mb-1 gap-3 ">
            <span className= "px-2 py-1 text-xs rounded-md 0 text-orange-600 bg-orange-100">{category} </span>
           <span className={`px-2 py-1 text-xs  rounded-md ${status==="Active" ? "bg-green-200 text-green-700" : "bg-blue-200 text-blue-900"}`} >
              {status} </span>
         </div>

         <div className='text-indigo-950 font-bold text-2xl mt-4'>{title}</div>
         <div className='text-xs text-gray-600'>{description}</div>
         <div className='text-xs text-gray-400 mt-4 mb-2  flex flex-col'>
          <span className='mb-2'> 📍{location}</span>
          <span> 📅{date}</span>
          </div>
          <div className="border-t-1 border-zinc-400 mt-2 mb-0">

          </div>
          
          <div className='mt-2 flex flex-row gap-3 '>
               <button className="w-full  px-2 py-1 rounded-lg text-white bg-blue-500 transition hover:text-blue-700 hover:border-blue-800 hover:border-1 hover:bg-blue-200 " onClick={() => onEdit(id)} >Edit</button>
               <button className="w-full  px-2 py-1 rounded-lg text-white bg-red-500 transition  hover:text-red-700 hover:border-red-800 hover:border-1 hover:bg-red-200" onClick={() => onDelete(id)} >Delete</button>
          </div>
      </div>
    </div>
  )
}

export default MyTaskCard