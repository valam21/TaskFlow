// src/App.jsx
import { useState, useEffect } from 'react';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import TodoFilters from './components/TodoFilters';
import logo from '../public/taskflow-logo.png';

function App() {
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    try {
      const storedTodos = localStorage.getItem('todoList');
      if (storedTodos) {
        setTodos(JSON.parse(storedTodos));
      }
    } catch (error) {
      console.error("Erreur lors du chargement des données depuis le localStorage:", error);
      setTodos([]);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('todoList', JSON.stringify(todos));
  }, [todos]);

  const addTodo = (title) => {
    if (title.trim() === '') {
      alert('Le titre de la tâche ne peut pas être vide.');
      return;
    }
    const newTodo = {
      id: Date.now(),
      title,
      completed: false,
      createdAt: new Date().toISOString()
    };
    setTodos([newTodo, ...todos]);
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const toggleComplete = (id) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const getFilteredTodos = () => {
    switch (filter) {
      case 'active':
        return todos.filter(todo => !todo.completed);
      case 'completed':
        return todos.filter(todo => todo.completed);
      case 'all':
      default:
        return todos;
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center py-10">
      <div className="flex items-center space-x-4">
        <img src={logo} alt="TaskFlow Logo" className="h-62 w-62" />
        {/* <h1 className="text-4xl font-bold text-gray-800">TaskFlow</h1> */}
      </div>
      <div className="w-full max-w-xl bg-white rounded-lg shadow-lg p-6">
        <TodoForm addTodo={addTodo} />
        <TodoFilters currentFilter={filter} setFilter={setFilter} />
        <TodoList 
          todos={getFilteredTodos()} 
          onDelete={deleteTodo} 
          onToggleComplete={toggleComplete} 
        />
      </div>

      <footer className="mt-8 text-sm text-gray-500">
        <p>Conçu par Ruthus ALLOGNON</p>
      </footer>
    </div>
  );
}

export default App;


