import React from 'react';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const TaskChart = ({ tasks }) => {
  const completed = tasks.filter(t => t.status === 'Completed').length;
  const pending = tasks.filter(t => t.status === 'Pending').length;

  const data = {
    labels: ['Pending', 'Completed'],
    datasets: [
      {
        label: 'Number of Tasks',
        data: [pending, completed],
        backgroundColor: ['orange', 'green'],
      },
    ],
  };

  return <Bar data={data} />;
};

export default TaskChart;
