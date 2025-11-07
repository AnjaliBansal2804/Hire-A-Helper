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

    const formData = new FormData();
    Object.entries(taskData).forEach(([key, value]) => {
      if (value) formData.append(key, value);
    });

    formData.append('startTime', `${taskData.startDate} ${taskData.startHour}:${taskData.startMinute}`);
    formData.append('endTime', `${taskData.endDate} ${taskData.endHour}:${taskData.endMinute}`);

    if (taskData.image) formData.append('picture', taskData.image);

    try {
      setLoading(true);

      const token = localStorage.getItem('token');
      if (!token) {
        alert('You must be logged in to add a task.');
        return;
      }

      await axios.post(
        'http://localhost:5000/api/tasks/addtask',
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setTaskSubmitted(true);
    } catch (error) {
      console.error('Error adding task:', error.response?.data || error.message);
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
          {/* Left Column */}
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
                required
              />
            </div>

            <div>
              <label className={labelStyle}>Mode of Working{requiredStar}</label>
              <input
                type="text"
                name="mode"
                value={taskData.mode}
                onChange={handleChange}
                placeholder="Hybrid / Onsite / Remote"
                className={inputStyle}
                required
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

          {/* Right Column */}
          <div className="space-y-6">
            <div>
              <label className={labelStyle}>Company{requiredStar}</label>
              <input
                type="text"
                name="company"
                value={taskData.company}
                onChange={handleChange}
                placeholder="Company name"
                className={inputStyle}
                required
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
                <label className={labelStyle}>Start Date</label>
                <input
                  type="text"
                  name="startDate"
                  value={taskData.startDate}
                  onChange={handleChange}
                  placeholder="dd/mm/yyyy"
                  className={inputStyle}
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
                <p className="text-gray-500 mb-4">Upload an image</p>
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
                  Upload
                </label>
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
