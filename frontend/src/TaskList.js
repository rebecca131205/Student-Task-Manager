import React, { useState, useEffect } from 'react';
import AddTaskForm from './components/AddTaskForm';
import TaskCard from './components/TaskCard';
import TaskChart from './components/TaskChart';
import axios from 'axios';

const TaskList = () => {
  const [tasks, setTasks] = useState([]);
  const [editingTask, setEditingTask] = useState(null);
  const [filter, setFilter] = useState('All');

  const fetchTasks = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/tasks');
      setTasks(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleEdit = (task) => setEditingTask(task);

  const handleDelete = async (id) => {
  const confirmDelete = window.confirm("Are you sure you want to delete this task?");
  if (!confirmDelete) return;

  try {
    await axios.delete(`http://localhost:5000/api/tasks/${id}`);
    fetchTasks(); // refresh list
  } catch (err) {
    console.error("Delete failed:", err);
  }
};


  return (
    <div style={{ maxWidth: '600px', margin: '20px auto', fontFamily: 'Arial, sans-serif' }}>
      <h1 style={{ textAlign: 'center' }}>Student Task Manager</h1>

      <AddTaskForm 
        onTaskAdded={fetchTasks} 
        editingTask={editingTask} 
        onEditComplete={() => { setEditingTask(null); fetchTasks(); }}
      />

      <div style={{ margin: '10px 0' }}>
        <label>Filter tasks: </label>
        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="All">All</option>
          <option value="Pending">Pending</option>
          <option value="Completed">Completed</option>
        </select>
      </div>

      <TaskChart tasks={tasks} />

      {tasks
        .filter(task => filter === 'All' || task.status === filter)
        .map(task => (
          <TaskCard
            key={task._id}
            task={task}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        ))
      }
    </div>
  );
};

export default TaskList;
