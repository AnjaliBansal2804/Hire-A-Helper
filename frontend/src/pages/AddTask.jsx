import React, { useState } from 'react';
import Navbar from '../components/navbar';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function AddTask() {
  const navigate = useNavigate();

  const defaultData = {
    title: '',
    description: '',
    company: '',
    companyDescription: '',
    location: '',
    category: '',
    mode: '',
    additionalDetails: '',
    startDate: '',
    endDate: '',
    startHour: '',
    startMinute: '',
    endHour: '',
    endMinute: '',
    image: null,
  };

  const [taskData, setTaskData] = useState(defaultData);
  const [loading, setLoading] = useState(false);
  const [taskSubmitted, setTaskSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setTaskData({
      ...taskData,
      [name]: files ? files[0] : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate required fields
    if (!taskData.title || !taskData.description || !taskData.location || !taskData.startDate) {
      alert('Please fill in all required fields: Title, Description, Location, and Start Date');
      return;
    }

    const formData = new FormData();
    
    
    formData.append('title', taskData.title);
    formData.append('description', taskData.description);
    formData.append('location', taskData.location);
    formData.append('category', taskData.category || '');
    
   
    if (taskData.company) formData.append('company', taskData.company);
    if (taskData.companyDescription) formData.append('companyDescription', taskData.companyDescription);
    if (taskData.mode) formData.append('mode', taskData.mode);
    if (taskData.additionalDetails) formData.append('additionalDetails', taskData.additionalDetails);

    
    const formatToISO = (dateStr) => {
      if (!dateStr) return '';
      const parts = dateStr.split('/');
      if (parts.length === 3) {
        return `${parts[2]}-${parts[1]}-${parts[0]}`;
      }
      return dateStr;
    };

    const startDateISO = formatToISO(taskData.startDate);
    const endDateISO = formatToISO(taskData.endDate);

    // Create proper datetime strings
    const startTime = `${startDateISO} ${taskData.startHour || '00'}:${taskData.startMinute || '00'}:00`;
    formData.append('startTime', startTime);

    if (taskData.endDate) {
      const endTime = `${endDateISO} ${taskData.endHour || '00'}:${taskData.endMinute || '00'}:00`;
      formData.append('endTime', endTime);
    }

    if (taskData.image) {
      formData.append('picture', taskData.image);
    }

    console.log('Sending form data:');
    for (let [key, value] of formData.entries()) {
      console.log(key + ': ' + value);
    }

    try {
      setLoading(true);
      const token = localStorage.getItem('token');
      if (!token) {
        alert('You must be logged in to add a task.');
        return;
      }

      const response = await axios.post(
        'http://localhost:5000/api/tasks/addtask',
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
            Authorization: `Bearer ${token}`,
          },
        }
      );

      console.log('Task created successfully:', response.data);
      setTaskSubmitted(true);
    } catch (error) {
      console.error('Full error:', error.response?.data || error.message);
      alert(`❌ Failed to add task: ${error.response?.data?.message || error.message}`);
    } finally {
      setLoading(false);
    }
  };

  
  const inputStyle =
    'w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 bg-white text-sm';
  const labelStyle = 'block text-sm font-bold text-gray-800 mb-1';
  const requiredStar = <span className="text-red-500">*</span>;

  return (
    <div className="bg-indigo-50 min-h-screen p-4">
      <Navbar highlight={false} />
      <h2 className="text-2xl font-bold text-gray-700 mt-6 mb-4 max-w-7xl mx-auto px-4">
        Add New Task
      </h2>

      <form
        onSubmit={handleSubmit}
        className="max-w-7xl mx-auto bg-[#D1CDF2] p-8 rounded-lg shadow-lg"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-6">
         
          <div className="space-y-6">
            <div>
              <label className={labelStyle}>Title{requiredStar}</label>
              <input
                type="text"
                name="title"
                value={taskData.title}
                onChange={handleChange}
                placeholder="Add title for the task"
                className={inputStyle}
                required
              />
            </div>

            <div>
              <label className={labelStyle}>Description{requiredStar}</label>
              <textarea
                name="description"
                value={taskData.description}
                onChange={handleChange}
                placeholder="Add description about the task"
                className={`${inputStyle} h-32`}
                required
              />
            </div>

            <div>
              <label className={labelStyle}>Location{requiredStar}</label>
              <input
                type="text"
                name="location"
                value={taskData.location}
                onChange={handleChange}
                placeholder="Type the location where to work"
                className={inputStyle}
                required
              />
            </div>

            <div>
              <label className={labelStyle}>Category{requiredStar}</label>
              <input
                type="text"
                name="category"
                value={taskData.category}
                onChange={handleChange}
                placeholder="Technology / Gardening / Home Furnishing"
                className={inputStyle}
              />
            </div>

            <div>
              <label className={labelStyle}>Mode of Working</label>
              <input
                type="text"
                name="mode"
                value={taskData.mode}
                onChange={handleChange}
                placeholder="Hybrid / Onsite / Remote"
                className={inputStyle}
              />
            </div>

            <div>
              <label className={labelStyle}>Additional Details</label>
              <textarea
                name="additionalDetails"
                value={taskData.additionalDetails}
                onChange={handleChange}
                placeholder={`Perks of working\nPayment methods\nDuration of work\nContact info`}
                className={`${inputStyle} h-32 whitespace-pre-wrap`}
              />
            </div>
          </div>

  
          <div className="space-y-6">
            <div>
              <label className={labelStyle}>Company</label>
              <input
                type="text"
                name="company"
                value={taskData.company}
                onChange={handleChange}
                placeholder="Company name"
                className={inputStyle}
              />

              <label className="block text-sm font-bold text-gray-800 mt-6 mb-1">
                Company Description
              </label>
             
              <input
                type="text"
                name="companyDescription"
                value={taskData.companyDescription}
                onChange={handleChange}
                placeholder="Company goals"
                className={inputStyle} 
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={labelStyle}>Start Date{requiredStar}</label>
                <input
                  type="text"
                  name="startDate"
                  value={taskData.startDate}
                  onChange={handleChange}
                  placeholder="dd/mm/yyyy"
                  className={inputStyle}
                  required
                />
              </div>
              <div>
                <label className={labelStyle}>End Date</label>
                <input
                  type="text"
                  name="endDate"
                  value={taskData.endDate}
                  onChange={handleChange}
                  placeholder="dd/mm/yyyy"
                  className={inputStyle}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={labelStyle}>Start Time</label>
                <div className="flex space-x-2 items-end">
                  {/* Added inputStyle here */}
                  <input
                    type="number"
                    name="startHour"
                    value={taskData.startHour}
                    onChange={handleChange}
                    placeholder="Hour"
                    className={`${inputStyle} w-1/2 text-center`}
                    min="0"
                    max="23"
                  />
                  <span className="text-gray-600 font-bold mb-1">:</span>
                  
                  <input
                    type="number"
                    name="startMinute"
                    value={taskData.startMinute}
                    onChange={handleChange}
                    placeholder="Min"
                    className={`${inputStyle} w-1/2 text-center`}
                    min="0"
                    max="59"
                  />
                </div>
              </div>

              <div>
                <label className={labelStyle}>End Time</label>
                <div className="flex space-x-2 items-end">
                 
                  <input
                    type="number"
                    name="endHour"
                    value={taskData.endHour}
                    onChange={handleChange}
                    placeholder="Hour"
                    className={`${inputStyle} w-1/2 text-center`}
                    min="0"
                    max="23"
                  />
                  <span className="text-gray-600 font-bold mb-1">:</span>
                 
                  <input
                    type="number"
                    name="endMinute"
                    value={taskData.endMinute}
                    onChange={handleChange}
                    placeholder="Min"
                    className={`${inputStyle} w-1/2 text-center`}
                    min="0"
                    max="59"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className={labelStyle}>Upload Image</label>
            
              <div className="border border-gray-400 rounded-md p-6 flex flex-col items-center justify-center bg-white h-full min-h-[150px]">
          
                <p className="text-gray-700 mb-4 font-medium">Upload an image for the task </p>
                <input
                  type="file"
                  name="image"
                  accept="image/*"
                  onChange={handleChange}
                  className="hidden"
                  id="image-upload"
                />
                <label
                  htmlFor="image-upload"
                  className="cursor-pointer bg-blue-500 text-white px-8 py-1 rounded-md hover:bg-blue-600 font-semibold transition duration-150"
                >
                  Choose File
                </label>
                {taskData.image && (
                  <p className="text-green-600 text-sm mt-2">File selected: **{taskData.image.name}**</p>
                )}
              </div>
            </div>
          </div>
        </div>

        
        <div className="text-center mt-8">
          {!taskSubmitted ? (
            <button
              type="submit"
              disabled={loading}
              className={`${
                loading ? 'bg-gray-400' : 'bg-green-400 hover:bg-green-500'
              } text-black font-extrabold px-16 py-3 rounded-lg shadow-md transition duration-150`}
            >
              {loading ? 'Adding...' : 'Add Task'}
            </button>
          ) : (
            <div className="space-y-4">
              <p className="text-green-800 font-bold">Task added successfully</p>

              <div className="flex justify-center gap-4">
                <button
                  type="button"
                  onClick={() => {
                    setTaskData(defaultData);
                    setTaskSubmitted(false);
                  }}
                  className="cursor-pointer bg-blue-500 hover:bg-blue-600 text-white px-10 py-2 rounded-md"
                >
                  Add Another Task
                </button>

                <button
                  type="button"
                  onClick={() => navigate('/mytasks')}
                  className="cursor-pointer bg-blue-500 hover:bg-blue-600 text-white px-10 py-2 rounded-md"
                >
                  Go to My Tasks
                </button>
              </div>
            </div>
          )}
        </div>
      </form>
    </div>
  );
}

{/*import React, { useState } from 'react';
import Navbar from '../components/navbar';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function AddTask() {
  const navigate = useNavigate();

  const [taskData, setTaskData] = useState({
    title: '',
    description: '',
    company: '',
    companyDescription: '',
    location: '',
    category: '',
    mode: '',
    additionalDetails: '',
    startDate: '',
    endDate: '',
    startHour: '',
    startMinute: '',
    endHour: '',
    endMinute: '',
    image: null,
  };

  const [taskData, setTaskData] = useState(defaultData);
  const [loading, setLoading] = useState(false);
  const [taskSubmitted, setTaskSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setTaskData({
      ...taskData,
      [name]: files ? files[0] : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate required fields
    if (!taskData.title || !taskData.description || !taskData.location || !taskData.startDate) {
      alert('Please fill in all required fields: Title, Description, Location, and Start Date');
      return;
    }

    const formData = new FormData();
    
    
    formData.append('title', taskData.title);
    formData.append('description', taskData.description);
    formData.append('location', taskData.location);
    formData.append('category', taskData.category || '');
    
   
    if (taskData.company) formData.append('company', taskData.company);
    if (taskData.companyDescription) formData.append('companyDescription', taskData.companyDescription);
    if (taskData.mode) formData.append('mode', taskData.mode);
    if (taskData.additionalDetails) formData.append('additionalDetails', taskData.additionalDetails);

    
    const formatToISO = (dateStr) => {
      if (!dateStr) return '';
      const parts = dateStr.split('/');
      if (parts.length === 3) {
        return `${parts[2]}-${parts[1]}-${parts[0]}`;
      }
      return dateStr;
    };

    const startDateISO = formatToISO(taskData.startDate);
    const endDateISO = formatToISO(taskData.endDate);

    // Create proper datetime strings
    const startTime = `${startDateISO} ${taskData.startHour || '00'}:${taskData.startMinute || '00'}:00`;
    formData.append('startTime', startTime);

    if (taskData.endDate) {
      const endTime = `${endDateISO} ${taskData.endHour || '00'}:${taskData.endMinute || '00'}:00`;
      formData.append('endTime', endTime);
    }

    if (taskData.image) {
      formData.append('picture', taskData.image);
    }

    console.log('Sending form data:');
    for (let [key, value] of formData.entries()) {
      console.log(key + ': ' + value);
    }

    try {
      setLoading(true);
      const token = localStorage.getItem('token');
      if (!token) {
        alert('You must be logged in to add a task.');
        return;
      }

      const response = await axios.post(
        'http://localhost:5000/api/tasks/addtask',
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
            Authorization: `Bearer ${token}`,
          },
        }
      );

      console.log('Task created successfully:', response.data);
      setTaskSubmitted(true);
    } catch (error) {
      console.error('Full error:', error.response?.data || error.message);
      alert(`❌ Failed to add task: ${error.response?.data?.message || error.message}`);
    } finally {
      setLoading(false);
    }
  };

  
  const inputStyle =
    'w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 bg-white text-sm';
  const labelStyle = 'block text-sm font-bold text-gray-800 mb-1';
  const requiredStar = <span className="text-red-500">*</span>;

  return (
    <div className="bg-indigo-50 min-h-screen pt-32 px-4 p-4">
      <Navbar highlight={false} />
      <h2 className="mb-4 mt-2 text-3xl  font-bold text-gray-700 max-w-7xl mx-auto px-4">
        Add New Task
      </h2>

      <form
        onSubmit={handleSubmit}
        className="max-w-7xl mx-auto bg-[#D1CDF2] p-8 rounded-lg shadow-lg"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-6">
<<<<<<< Updated upstream
         
=======
    
>>>>>>> Stashed changes
          <div className="space-y-6">
            <div>
              <label className={labelStyle}>Title{requiredStar}</label>
              <input
                type="text"
                name="title"
                value={taskData.title}
                onChange={handleChange}
                placeholder="Add title for the task"
                className={inputStyle}
                required
              />
            </div>

            <div>
              <label className={labelStyle}>Description{requiredStar}</label>
              <textarea
                name="description"
                value={taskData.description}
                onChange={handleChange}
                placeholder="Add description about the task"
                className={`${inputStyle} h-32`}
                required
              />
            </div>

            <div>
              <label className={labelStyle}>Location{requiredStar}</label>
              <input
                type="text"
                name="location"
                value={taskData.location}
                onChange={handleChange}
                placeholder="Type the location where to work"
                className={inputStyle}
                required
              />
            </div>

            <div>
              <label className={labelStyle}>Category{requiredStar}</label>
              <input
                type="text"
                name="category"
                value={taskData.category}
                onChange={handleChange}
                placeholder="Technology / Gardening / Home Furnishing"
                className={inputStyle}
              />
            </div>

            <div>
              <label className={labelStyle}>Mode of Working</label>
              <input
                type="text"
                name="mode"
                value={taskData.mode}
                onChange={handleChange}
                placeholder="Hybrid / Onsite / Remote"
                className={inputStyle}
              />
            </div>

            <div>
              <label className={labelStyle}>Additional Details</label>
              <textarea
                name="additionalDetails"
                value={taskData.additionalDetails}
                onChange={handleChange}
                placeholder={`Perks of working\nPayment methods\nDuration of work\nContact info`}
                className={`${inputStyle} h-32 whitespace-pre-wrap`}
              />
            </div>
          </div>

        
          <div className="space-y-6">
            <div>
              <label className={labelStyle}>Company</label>
              <input
                type="text"
                name="company"
                value={taskData.company}
                onChange={handleChange}
                placeholder="Company name"
                className={inputStyle}
              />

              <label className="block text-sm font-bold text-gray-800 mt-6 mb-1">
                Company Description
              </label>
             
              <input
                type="text"
                name="companyDescription"
                value={taskData.companyDescription}
                onChange={handleChange}
                placeholder="Company goals"
                className={inputStyle} 
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={labelStyle}>Start Date{requiredStar}</label>
                <input
                  type="text"
                  name="startDate"
                  value={taskData.startDate}
                  onChange={handleChange}
                  placeholder="dd/mm/yyyy"
                  className={inputStyle}
                  required
                />
              </div>
              <div>
                <label className={labelStyle}>End Date</label>
                <input
                  type="text"
                  name="endDate"
                  value={taskData.endDate}
                  onChange={handleChange}
                  placeholder="dd/mm/yyyy"
                  className={inputStyle}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={labelStyle}>Start Time</label>
                <div className="flex space-x-2 items-end">
                
                  <input
                    type="number"
                    name="startHour"
                    value={taskData.startHour}
                    onChange={handleChange}
                    placeholder="Hour"
                    className={`${inputStyle} w-1/2 text-center`}
                    min="0"
                    max="23"
                  />
                  <span className="text-gray-600 font-bold mb-1">:</span>
                  
                  <input
                    type="number"
                    name="startMinute"
                    value={taskData.startMinute}
                    onChange={handleChange}
                    placeholder="Min"
                    className={`${inputStyle} w-1/2 text-center`}
                    min="0"
                    max="59"
                  />
                </div>
              </div>

              <div>
                <label className={labelStyle}>End Time</label>
                <div className="flex space-x-2 items-end">
                 
                  <input
                    type="number"
                    name="endHour"
                    value={taskData.endHour}
                    onChange={handleChange}
                    placeholder="Hour"
                    className={`${inputStyle} w-1/2 text-center`}
                    min="0"
                    max="23"
                  />
                  <span className="text-gray-600 font-bold mb-1">:</span>
                 
                  <input
                    type="number"
                    name="endMinute"
                    value={taskData.endMinute}
                    onChange={handleChange}
                    placeholder="Min"
                    className={`${inputStyle} w-1/2 text-center`}
                    min="0"
                    max="59"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className={labelStyle}>Upload Image</label>
            
              <div className="border border-gray-400 rounded-md p-6 flex flex-col items-center justify-center bg-white h-full min-h-[150px]">
          
                <p className="text-gray-400 mb-3 font-medium">Upload</p>
                <input
                  type="file"
                  name="image"
                  accept="image/*"
                  onChange={handleChange}
                  className="hidden"
                  id="image-upload"
                />
                <label
                  htmlFor="image-upload"
                  className="cursor-pointer bg-blue-500 text-white px-8 py-1 rounded-md hover:bg-blue-600 font-semibold transition duration-150"
                >
                  Choose File
                </label>
                {taskData.image && (
                  <p className="text-green-600 text-sm mt-2">File selected: **{taskData.image.name}**</p>
                )}
              </div>
            </div>
          </div>
        </div>

        
        <div className="text-center mt-8">
          {!taskSubmitted ? (
            <button
              type="submit"
              disabled={loading}
              className={`${
                loading ? 'bg-gray-400' : 'bg-green-400 hover:bg-green-500'
              } text-black font-extrabold px-16 py-3 rounded-lg shadow-md transition duration-150`}
            >
              {loading ? 'Adding...' : 'Add Task'}
            </button>
          ) : (
            <div className="space-y-4">
              <p className="text-green-800 font-bold">Task added successfully</p>

              <div className="flex justify-center gap-4">
                <button
                  type="button"
                  onClick={() => {
                    setTaskData(defaultData);
                    setTaskSubmitted(false);
                  }}
                  className="cursor-pointer bg-blue-500 hover:bg-blue-600 text-white px-10 py-2 rounded-md"
                >
                  Add Another Task
                </button>

                <button
                  type="button"
                  onClick={() => navigate('/mytasks')}
                  className="cursor-pointer bg-blue-500 hover:bg-blue-600 text-white px-10 py-2 rounded-md"
                >
                  Go to My Tasks
                </button>
              </div>
            </div>
          )}
        </div>
      </form>
    </div>
  );
}
*/}

