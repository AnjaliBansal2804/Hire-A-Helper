import React from 'react'


const FeedCard = ({
    image,
    username,
    title,
    status,
    description,
    location,
    date,
    requestState,
    category
}) => {
  return (
    <div className='bg-white min-h-[200px] flex flex-col shadow-md overflow-hidden rounded-lg m-2 transition-transform hover:scale-105' >
      <img src={image} alt={title} className="object-cover h-42 w-full" />
      <div className= "p-2 flex-1 flex flex-col justify-between"> 
        <div>
          <span className= "px-2 py-0.5 text-xs rounded-md 0 text-indigo-600 bg-blue-200">{category} </span>
        </div>
         <div className="flex flex-row justify-between items-center mt-2 mb-1">
            <span className="font-semibold text-xl text-gray-800">{username}</span>
            <span className={`px-2 py-1 text-xs  rounded-md ${status==="Active" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`} >
              {status} </span>
         </div>

         <div className='text-indigo-950 font-bold text-2xl'>{title}</div>
         <div className='text-xs text-gray-600 mt-1'>{description}</div>
         <div className='text-xs text-gray-400 mt-2 flex flex-col'>
          <span>📍{location}</span>
          <span> 📅{date}</span>
          </div>
          
          <div className='mt-4'>
            { requestState ==="none" &&(
                <button className="w-full rounded px-2 py-1 text-white bg-teal-600 transition hover:bg-teal-700 ">Send Request</button>
              )
            }

            { requestState ==="sent" &&(
                <button className="w-full rounded px-2 py-1 text-white bg-orange-400 transition hover:bg-orange-600 cursor-not-allowed" disabled>Request Sent</button>
              )
            }

            { requestState ==="completed" &&(
                <button className="w-full rounded px-2 py-1 text-white bg-red-500 transition cursor-not-allowed" disabled>Completed</button>
              )
            }
          </div>

      </div>
    </div>
  )
}

export default FeedCard