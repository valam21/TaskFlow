// src/components/TodoItem.jsx
function TodoItem({ todo, onDelete, onToggleComplete }) {
  return (
    <li className="flex items-center p-4 bg-gray-50 rounded-lg shadow-sm">
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggleComplete(todo.id)}
        className="w-5 h-5 text-green-500 border-gray-300 rounded focus:ring-green-500 cursor-pointer"
      />
      <span 
        className={`ml-4 flex-grow text-lg ${todo.completed ? 'line-through text-gray-400' : 'text-gray-800'}`}
      >
        {todo.title}
      </span>
      <button
        onClick={() => onDelete(todo.id)}
        className="p-2 text-red-500 hover:text-red-700 transition-colors"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm6 0a1 1 0 11-2 0v6a1 1 0 112 0V8z" clipRule="evenodd" />
        </svg>
      </button>
    </li>
  );
}

export default TodoItem;