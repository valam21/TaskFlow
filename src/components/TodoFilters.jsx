// src/components/TodoFilters.jsx
function TodoFilters({ currentFilter, setFilter }) {
  const filterButtons = [
    { label: 'Toutes', value: 'all' },
    { label: 'Actives', value: 'active' },
    { label: 'Terminées', value: 'completed' }
  ];

  return (
    <div className="flex justify-center space-x-4 mb-6">
      {filterButtons.map(btn => (
        <button
          key={btn.value}
          onClick={() => setFilter(btn.value)}
          className={`py-2 px-4 rounded-lg font-medium transition-colors ${
            currentFilter === btn.value
              ? 'bg-blue-500 text-white shadow'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          {btn.label}
        </button>
      ))}
    </div>
  );
}

export default TodoFilters;