import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import './App.css';
import Home from './pages/HOme';
import Statistics from './pages/Statistics';
import About from './pages/About';

function App() {
  const [tasks, setTasks] = useState([]);

  // TODO: useEffect to load tasks from localStorage on mount
  useEffect(() => {
    // Add your code here to load tasks from localStorage
    // Hint: localStorage.getItem('tasks')
  }, []); // Empty dependency array - runs once on mount

  // TODO: useEffect to save tasks to localStorage whenever tasks change
  useEffect(() => {
    // Add your code here to save tasks to localStorage
    // Hint: localStorage.setItem('tasks', JSON.stringify(tasks))
  }, [tasks]); // Runs whenever tasks array changes

  const addTask = (taskText) => {
    const newTask = {
      id: Date.now(),
      text: taskText,
      completed: false,
      createdAt: new Date().toISOString(),
    };
    setTasks([...tasks, newTask]);
  };

  // TODO: Students implement deleteTask
  const deleteTask = (id) => {
    // Add your code here
  };

  // TODO: Students implement toggleComplete
  const toggleComplete = (id) => {
    // Add your code here
  };

  // TODO: Students implement editTask
  const editTask = (id, newText) => {
    // Add your code here
  };

  return (
    <Router>
      <div className="app-container">
        <Navbar />
        <div className="content">
          <Routes>
            {/* TODO: Pass tasks and handler functions as props to pages */}
            <Route path="/" element={<Home tasks={tasks} onAddTask={addTask} onDeleteTask={deleteTask} onToggleComplete={toggleComplete} onEditTask={editTask} />} />
            <Route path="/statistics" element={<Statistics tasks={tasks} />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;