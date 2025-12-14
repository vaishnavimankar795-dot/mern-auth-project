import React, { useEffect, useState } from 'react';
import axios from 'axios';

const Tasks = () => {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');

  const token = localStorage.getItem('token'); // assuming you store JWT here

  const config = { headers: { Authorization: `Bearer ${token}` } };

  const fetchTasks = async () => {
    const { data } = await axios.get('http://127.0.0.1:5002/api/tasks', config);
    setTasks(data);
  };

  const addTask = async () => {
    await axios.post('http://127.0.0.1:5002/api/tasks', { title, description: desc }, config);
    setTitle('');
    setDesc('');
    fetchTasks();
  };

  const deleteTask = async (id) => {
    await axios.delete(`http://127.0.0.1:5002/api/tasks/${id}`, config);
    fetchTasks();
  };

  useEffect(() => { fetchTasks(); }, []);

  return (
    <div>
      <h1>Tasks</h1>
      <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" />
      <input value={desc} onChange={(e) => setDesc(e.target.value)} placeholder="Description" />
      <button onClick={addTask}>Add Task</button>
      <ul>
        {tasks.map((t) => (
          <li key={t._id}>
            {t.title} - {t.description}
            <button onClick={() => deleteTask(t._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Tasks;
