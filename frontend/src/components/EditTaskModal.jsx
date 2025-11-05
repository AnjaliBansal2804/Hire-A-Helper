import React, { useState, useLayoutEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

const EditTaskModal = ({ task, onClose, onSave }) => {
  const [formData, setFormData] = useState({
    title: task?.title || "",
    description: task?.description || "",
    location: task?.location || "",
    category: task?.category || "",
    status: task?.status || "open",
  });

  const titleRef = useRef(null);

  // UseLayoutEffect ensures the input gets focus *before* first paint
  useLayoutEffect(() => {
    const timeout = setTimeout(() => {
      if (titleRef.current) titleRef.current.focus();
    }, 150);
    return () => clearTimeout(timeout);
  }, [task]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(task._id, formData);
  };

  return (
    <AnimatePresence>
      {task && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          {/* Modal */}
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 260, damping: 25 }}
          >
            <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-6 ring-1 ring-gray-100">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-semibold text-gray-800">Edit Task</h2>
                <button
                  onClick={onClose}
                  className="text-gray-400 hover:text-gray-600 text-2xl leading-none"
                >
                  ✕
                </button>
              </div>

              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div>
                  <label className="block text-sm text-gray-600 mb-1">Title</label>
                  <input
                    ref={titleRef}
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    placeholder="Enter title"
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-800 
                               focus:outline-none focus:ring-2 focus:ring-indigo-500 caret-indigo-600"
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-600 mb-1">Description</label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    rows={3}
                    placeholder="Enter description"
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-800 
                               focus:outline-none focus:ring-2 focus:ring-indigo-500 caret-indigo-600 resize-none"
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-600 mb-1">Location</label>
                  <input
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    placeholder="Enter location"
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-800 
                               focus:outline-none focus:ring-2 focus:ring-indigo-500 caret-indigo-600"
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-600 mb-1">Category</label>
                  <input
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    placeholder="Enter category"
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-800 
                               focus:outline-none focus:ring-2 focus:ring-indigo-500 caret-indigo-600"
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-600 mb-1">Status</label>
                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-800 
                               focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="open">Open</option>
                    <option value="in-progress">In Progress</option>
                    <option value="completed">Completed</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </div>

                <div className="flex justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-gray-700 transition"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 rounded-lg text-white font-medium transition"
                  >
                    Save
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default EditTaskModal;


/*// frontend/src/components/EditTaskModal.jsx
import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

const EditTaskModal = ({ task, onClose, onSave }) => {
  const [formData, setFormData] = useState({
    title: task?.title || "",
    description: task?.description || "",
    location: task?.location || "",
    category: task?.category || "",
    status: task?.status || "open", // use backend-friendly default
  });

  // update form if task changes (important when re-opening with different task)
  useEffect(() => {
    setFormData({
      title: task?.title || "",
      description: task?.description || "",
      location: task?.location || "",
      category: task?.category || "",
      status: task?.status || "open",
    });
  }, [task]);

  // focus the title input when modal opens
  const titleRef = useRef(null);
  useEffect(() => {
    if (titleRef.current) {
      // small timeout so browser has time to render modal
      const t = setTimeout(() => titleRef.current.focus(), 80);
      return () => clearTimeout(t);
    }
  }, [task]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // keep same signature as before: onSave(task._id, formData)
    onSave(task._id, formData);
  };

  return (
    <AnimatePresence>
      {task && (
        <>
          
          <motion.div
            className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            aria-hidden="true"
          />

          
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            role="dialog"
            aria-modal="true"
            aria-label="Edit Task Modal"
          >
            <motion.div
              className="w-full max-w-lg bg-white rounded-2xl shadow-2xl p-6 ring-1 ring-black/5"
              initial={{ y: 16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 12, opacity: 0 }}
            >
              
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-2xl font-semibold text-gray-800">Edit Task</h3>
                  <p className="text-sm text-gray-500 mt-1">Update the fields you want to change.</p>
                </div>

                <button
                  onClick={onClose}
                  aria-label="Close edit modal"
                  className="text-gray-500 hover:text-gray-700 rounded-full p-1 transition"
                >
                  <span className="text-2xl leading-none">✕</span>
                </button>
              </div>

              
              <form onSubmit={handleSubmit} className="mt-5 grid gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                  <input
                    ref={titleRef}
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    required
                    placeholder="Task title"
                    className="w-full rounded-lg border border-gray-200 px-4 py-2 text-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    rows={4}
                    placeholder="Describe the task..."
                    className="w-full rounded-lg border border-gray-200 px-4 py-2 text-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition resize-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                    <input
                      name="location"
                      value={formData.location}
                      onChange={handleChange}
                      placeholder="Where is the task?"
                      className="w-full rounded-lg border border-gray-200 px-4 py-2 text-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                    <input
                      name="category"
                      value={formData.category}
                      onChange={handleChange}
                      placeholder="Category (e.g., Home, Paint)"
                      className="w-full rounded-lg border border-gray-200 px-4 py-2 text-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Start time</label>
                    <input
                      name="start_time"
                      type="datetime-local"
                      value={formData.start_time || ""}
                      onChange={(e) => setFormData((p) => ({ ...p, start_time: e.target.value }))}
                      className="w-full rounded-lg border border-gray-200 px-3 py-2 text-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                    <select
                      name="status"
                      value={formData.status}
                      onChange={handleChange}
                      className="w-full rounded-lg border border-gray-200 px-3 py-2 text-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
                    >
                      
                      <option value="open">Open</option>
                      <option value="in-progress">In Progress</option>
                      <option value="completed">Completed</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                  </div>
                </div>

                
                <div className="mt-3 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-700 transition"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-medium transition"
                  >
                    Save changes
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default EditTaskModal;*/
