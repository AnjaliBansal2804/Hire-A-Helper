import React, { useEffect, useState } from 'react';
import Navbar from '../components/navbar';
import MyTaskCard from '../components/mytaskcard';
import EditTaskModal from '../components/EditTaskModal';

export default function MyTasks() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editingTask, setEditingTask] = useState(null);
  const token = localStorage.getItem('token'); 

  useEffect(() => {
    fetchTasks();
  }, []);

  
    const fetchTasks = async () => {
      try {
        
        const response = await fetch('http://localhost:5000/api/tasks/my', {
          headers: {
            'Authorization': `Bearer ${token}`,
          },
        });

         if (response.status === 401) {
          localStorage.removeItem("token");
          window.location.href = "/signin";
          return;
        }

        if (!response.ok) {
          throw new Error('Failed to fetch tasks');
        }

        const data = await response.json();
        setTasks(data.tasks || []); 
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    
    const handleDelete = async (id) => {
     if (!window.confirm('Are you sure you want to delete this task?')) return;
     try {
      const response = await fetch(`http://localhost:5000/api/tasks/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` },
      });

      if (!response.ok) throw new Error('Failed to delete task');
      
      setTasks(tasks.filter((task) => task._id !== id));
      alert('Task deleted successfully');
    } catch (err) {
      alert(err.message);
    }
  };

  const handleEdit = async(id) => {
    const task = tasks.find((t) => t._id === id);
    setEditingTask(task);
  };

    const handleSave = async (id, updatedFields) => {
    try {
      const response = await fetch(`http://localhost:5000/api/tasks/${id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(updatedFields),
      });

      if (!response.ok) throw new Error('Failed to update task');
      const data = await response.json();

      // Update UI with new data
      setTasks(tasks.map((t) => (t._id === id ? data.task : t)));
      setEditingTask(null);
      alert('Task updated successfully');
    } catch (err) {
      alert(err.message);
    }
  };
    

  return (
    <div className="bg-indigo-100 min-h-screen min-w-full pt-32 px-4 p-2">
      <Navbar />
      <h2 className="mb-4 mt-2 text-3xl font-bold text-gray-700 px-4">My Tasks</h2>

      {loading && <div className="px-4 text-gray-500">Loading...</div>}
      {error && <div className="px-4 text-red-500">Error: {error}</div>}

      <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4">
        {tasks.length > 0 ? (
          tasks.map((task) => (
            <MyTaskCard
              key={task._id}
              id={task._id}
              image={task.image || '/images/cardimage3.png'}
              title={task.title}
              status={task.status}
              description={task.description}
              location={task.location}
              date={new Date(task.date).toLocaleDateString()}
              category={task.category}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ))
        ) : (
          !loading && <p className="px-4 text-gray-500">No tasks found.</p>
        )}
      </div>
      {editingTask && (
        <EditTaskModal
          task={editingTask}
          onClose={() => setEditingTask(null)}
          onSave={handleSave}
        />
      )}
    </div>
  );
}
