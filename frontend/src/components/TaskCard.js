import React from 'react';

const TaskCard = ({ task, onEdit, onDelete }) => {
  return (
    <div style={{ border: '1px solid gray', padding: '10px', borderRadius: '5px', marginBottom: '10px' }}>
      <h3>{task.title}</h3>
      <p>{task.description}</p>
      <p>Status: {task.status}</p>
      <p>Due: {task.dueDate.split('T')[0]}</p>
      <button onClick={() => onEdit(task)} style={{ marginRight: '5px' }}>Edit</button>
      <button onClick={() => onDelete(task._id)}>Delete</button>
    </div>
  );
};

export default TaskCard;
