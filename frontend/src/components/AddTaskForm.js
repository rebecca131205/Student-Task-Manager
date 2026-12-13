import React, { useState, useEffect } from 'react';
import axios from 'axios';

const AddTaskForm = ({ onTaskAdded, editingTask, onEditComplete }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [status, setStatus] = useState('Pending');

  useEffect(() => {
    if (editingTask) {
      setTitle(editingTask.title);
      setDescription(editingTask.description);
      setDueDate(editingTask.dueDate.split('T')[0]);
      setStatus(editingTask.status);
    }
  }, [editingTask]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const taskData = { title, description, dueDate, status };

    try {
      if (editingTask) {
        await axios.put(`http://localhost:5000/api/tasks/${editingTask._id}`, taskData);
        onEditComplete();
      } else {
        await axios.post('http://localhost:5000/api/tasks', taskData);
        onTaskAdded();
      }
      setTitle('');
      setDescription('');
      setDueDate('');
      setStatus('Pending');
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: '20px', border: '1px solid gray', padding: '10px', borderRadius: '5px' }}>
      <input 
        type="text" placeholder="Title" 
        value={title} onChange={(e) => setTitle(e.target.value)} 
        required style={{ width: '100%', marginBottom: '5px' }} 
      />
      <textarea 
        placeholder="Description" 
        value={description} onChange={(e) => setDescription(e.target.value)} 
        required style={{ width: '100%', marginBottom: '5px' }} 
      />
      <input 
        type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} 
        required style={{ width: '100%', marginBottom: '5px' }} 
      />
      <select value={status} onChange={(e) => setStatus(e.target.value)} style={{ width: '100%', marginBottom: '5px' }}>
        <option value="Pending">Pending</option>
        <option value="Completed">Completed</option>
      </select>
      <button type="submit" style={{ width: '100%', padding: '8px', borderRadius: '5px', border: 'none', backgroundColor: 'blue', color: 'white', cursor: 'pointer' }}>
        {editingTask ? 'Update Task' : 'Add Task'}
      </button>
    </form>
  );
};

export default AddTaskForm;
