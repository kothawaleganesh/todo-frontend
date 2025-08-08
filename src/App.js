import React, { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

const API_URL = "https://localhost:7256/api/todoitems";

function App() {
  const [todos, setTodos] = useState([]);
  const [filters, setFilters] = useState({ isComplete: "", priority: "" });
  const [form, setForm] = useState({ title: "", description: "", dueDate: "", priority: "Medium" });

  useEffect(() => { loadTodos(); }, [filters]);

  const loadTodos = async () => {
    let filterParams = "";
    if (filters.isComplete !== "") filterParams += `isComplete=${filters.isComplete}&`;
    if (filters.priority !== "") filterParams += `priority=${filters.priority}&`;
    const res = await axios.get(`${API_URL}?${filterParams}`);
    setTodos(res.data);
  };

  const addTodo = async (e) => {
    e.preventDefault();
    if (!form.title) return;
    await axios.post(API_URL, { ...form, isComplete: false });
    setForm({ title: "", description: "", dueDate: "", priority: "Medium" });
    loadTodos();
  };

  const deleteTodo = async (id) => {
    await axios.delete(`${API_URL}/${id}`);
    loadTodos();
  };

  const toggleComplete = async (todo) => {
    await axios.put(`${API_URL}/${todo.id}`, { ...todo, isComplete: !todo.isComplete });
    loadTodos();
  };

  return (
    <div className="container">
      <h1>To-Do List</h1>
      <form className="todo-form" onSubmit={addTodo}>
        <input
          value={form.title}
          onChange={e => setForm({ ...form, title: e.target.value })}
          placeholder="Task title"
          required
        />
        <input
          value={form.description}
          onChange={e => setForm({ ...form, description: e.target.value })}
          placeholder="Description"
        />
        <input
          type="date"
          value={form.dueDate}
          onChange={e => setForm({ ...form, dueDate: e.target.value })}
        />
        <select
          value={form.priority}
          onChange={e => setForm({ ...form, priority: e.target.value })}
        >
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>
        <button>Add</button>
      </form>
      <div className="filters">
        <select onChange={e => setFilters({ ...filters, isComplete: e.target.value })}>
          <option value="">All</option>
          <option value="false">Active</option>
          <option value="true">Completed</option>
        </select>
        <select onChange={e => setFilters({ ...filters, priority: e.target.value })}>
          <option value="">All Priorities</option>
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>
      </div>
      <ul className="todo-list">
        {todos.map(todo =>
          <li key={todo.id} className={todo.isComplete ? "complete" : ""}>
            <div onClick={() => toggleComplete(todo)}>
              <h3>{todo.title}</h3>
              <span>{todo.description}</span>
              {todo.dueDate && <span className="due-date">Due: {todo.dueDate.slice(0,10)}</span>}
              <span className={`priority ${todo.priority.toLowerCase()}`}>{todo.priority}</span>
            </div>
            <button onClick={() => deleteTodo(todo.id)}>✖</button>
          </li>
        )}
      </ul>
    </div>
  );
}

export default App;
