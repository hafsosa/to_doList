import { useState, useEffect } from "react";
import TaskForm from "./TaskForm";
import TaskList from "./TaskList";
import Filters from "./Filters";

function App() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("tasks"));
    if (data) setTasks(data);
  }, []);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (text) => {
    setTasks(prev => [
      ...prev,
      { id: Date.now(), text, completed: false }
    ]);
  };

  const toggleTask = (id) => {
    setTasks(prevTasks =>
      prevTasks.map(task =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks(prevTasks => prevTasks.filter(t => t.id !== id));
  };

  const filteredTasks = tasks.filter(t => {
    if (filter === "active") return !t.completed;
    if (filter === "completed") return t.completed;
    return true;
  });

  const remaining = tasks
    ? tasks.filter(t => t && t.completed === false).length
    : 0;

  return (
  <div className="app">
    <div className="header">
      <h1>To-Do List</h1>
    </div>

    <TaskForm addTask={addTask} />
    <Filters setFilter={setFilter}/>
    <p>Tâches restantes : {remaining}</p>
    
    <TaskList
      tasks={filteredTasks}
      toggleTask={toggleTask}
      deleteTask={deleteTask}
    />
  </div>
);
}

export default App;