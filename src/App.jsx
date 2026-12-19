import { useState, useEffect } from 'react';
import TaskList from './components/TaskList';
import AddTaskForm from './components/AddTaskForm';
import Filter from './components/Filter';
import './App.css';

function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('todo_tasks');
    return saved
      ? JSON.parse(saved)
      : [
          { id: 1, text: 'Первая тестовая задача', completed: false },
          { id: 2, text: 'Вторая тестовая задача', completed: false },
        ];
  });
  const [showCompleted, setShowCompleted] = useState(false);
  const [showUncompleted, setShowUncompleted] = useState(false);
  const [dark, setDark] = useState(false);
  useEffect(() => {
    localStorage.setItem('todo_tasks', JSON.stringify(tasks));
  }, [tasks]);
  const addTask = (text) => {
    const newTask = { id: Date.now(), text, completed: false };
    setTasks([...tasks, newTask]);
  };
  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };
  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task 
      )
    );
  };
  const editTask = (id, newText) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, text: newText } : task
      )
    );
  };
  const filteredTasks = tasks.filter((task) => {
    if (showCompleted && !showUncompleted) return task.completed;
    if (!showCompleted && showUncompleted) return !task.completed;
    return true;
  });
  return (
    <div>
      <button
      style={{ display: 'block', marginLeft: 'auto', marginBottom: '10px' }}
      onClick={() => {
        setDark(!dark);
        document.body.classList.toggle('dark-theme');
      }}
    >
      {dark ? '🔆 Светлая тема' : '🌙 Темная тема'}
    </button>
      <h1>Список задач</h1>
      <AddTaskForm onAdd ={addTask} />
      <Filter
        showCompleted={showCompleted}
        setShowCompleted={setShowCompleted}
        showUncompleted={showUncompleted}
        setShowUncompleted={setShowUncompleted}
      />
      <TaskList
        tasks={filteredTasks}
        onDelete={deleteTask}
        onToggle={toggleTask}
        onEdit={editTask}
      />
    </div>
  );
}

export default App;