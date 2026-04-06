import React, { useState, useRef, useEffect, useCallback } from "react";
import TaskItem from "./TaskItem";

export default function TaskList() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [];
  });
  const inputRef = useRef();

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = useCallback(() => {
    const value = inputRef.current.value.trim();
    if (value) {
      setTasks(prev => [...prev, value]);
      inputRef.current.value = "";
    }
  }, []);

  const removeTask = useCallback((index) => {
    setTasks(prev => prev.filter((_, i) => i !== index));
  }, []);

  return (
    <div style={{ marginBottom: 20 }}>
      <h3>Tasks</h3>
      <input ref={inputRef} placeholder="New Task" />
      <button onClick={addTask} style={{ marginLeft: 5 }}>Add Task</button>
      <ul>
        {tasks.map((task, index) => (
          <TaskItem key={index} task={task} index={index} onRemove={removeTask} />
        ))}
      </ul>
    </div>
  );
}