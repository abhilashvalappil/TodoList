import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import TodoInput from "./Components/TodoInput";
import TodoList from "./Components/TodoList";
import './App.css'

function App() {
  const [todos, setTodos] = useState([]);
  const [error, setError] = useState('');

  const addTodo = (todoText) => {
    if(todos.some((todo) => todo.text === todoText)){
      setError('Task already exist in the list')
      return;
    }

    const newTodo = {id:Date.now(), text: todoText, completed:false };
    setTodos([...todos,newTodo])
    setError('')
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const toggleComplete = (id) => {
    setTodos(todos.map((todo) => todo.id === id ? {...todo, completed: !todo.completed} : todo))
  };

  const editTodo = (id, newText) => {
    if (todos.some((todo) => todo.text === newText && todo.id !== id)) {
      setError('Task already exist in the list')
      return;
    }

    setTodos(todos.map((todo) => todo.id === id ? {...todo, text:newText} : todo ))
    setError('')
  };

  const totalTodos = (todos) =>{
    return todos.length;
  }


  return (
    <div className='App'>
      <h1>Todo List</h1>
      <p>Total todos: {totalTodos(todos)}</p>
      {error && <p className="error-message">{error}</p>}
      <TodoInput addTodo={addTodo} />
      <TodoList todos={todos} deleteTodo={deleteTodo} toggleComplete={toggleComplete} editTodo={editTodo} />
    </div>
    
  )
}

export default App;
