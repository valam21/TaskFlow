// src/components/TodoForm.jsx
import { useState } from 'react';

function TodoForm({ addTodo }) {
  const [inputValue, setInputValue] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputValue.trim() === '') {
      // Message d'erreur si le champ est vide
      alert('Veuillez entrer une tâche.');
      return;
    }
    addTodo(inputValue);
    setInputValue(''); // Réinitialisation du champ après ajout
  };

  return (
    <form onSubmit={handleSubmit} className="flex items-center space-x-2 mb-6">
      <input
        type="text"
        className="flex-grow p-3 rounded-lg border-2 border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
        placeholder="Ajouter une nouvelle tâche..."
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
      />
      <button
        type="submit"
        className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
      >
        Ajouter
      </button>
    </form>
  );
}

export default TodoForm;