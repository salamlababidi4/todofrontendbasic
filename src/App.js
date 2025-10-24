import React, { useState } from 'react';
import TodoItem from './components/TodoItem';
import './styles.css';

const App = () => {
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState('');

  const addTodo = () => {
    if (inputValue.trim() !== '') {
      const newTodo = {
        id: Date.now(),
        text: inputValue,
        completed: false
      };
      setTodos([...todos, newTodo]);
      setInputValue('');
    }
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const toggleTodo = (id) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      addTodo();
    }
  };

  return (
    <div className="app">
      <div className="todo-container">
        <h1>To-Do Mini</h1>
        <p>made by Salam :)</p>
        
        <div className="input-section">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Enter task..."
            className="todo-input"
          />
          <button onClick={addTodo} className="add-btn">
            Kabesu kabesu
          </button>
        </div>

        <div className="todos-count">
          {todos.length === 0 ? 'mafi shi lahlla2 finally free' : 
           `${todos.filter(todo => !todo.completed).length} of ${todos.length} tasks remaining`}
        </div>

        <div className="todos-list">
          {todos.map(todo => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onDelete={deleteTodo}
              onToggle={toggleTodo}
            />
          ))}
        </div>

        {todos.length > 0 && (
          <button 
            onClick={() => setTodos([])}
            className="clear-all-btn"
          >
            Clear All Tasks
          </button>
        )}
      </div>
    </div>
  );
};

export default App;