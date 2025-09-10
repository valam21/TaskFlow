// src/components/TodoList.jsx
import TodoItem from './TodoItem';

function TodoList({ todos, onDelete, onToggleComplete }) {
  return (
    <ul className="space-y-3">
      {todos.length > 0 ? (
        todos.map(todo => (
          <TodoItem 
            key={todo.id} 
            todo={todo} 
            onDelete={onDelete} 
            onToggleComplete={onToggleComplete} 
          />
        ))
      ) : (
        <p className="text-center text-gray-500 italic">
          Aucune tâche à afficher.
        </p>
      )}
    </ul>
  );
}

export default TodoList;