import { useState } from 'react'
import './App.css'
import Header from './components/Header'
import AddTodo from './components/AddTodo'
import TodoList from './components/TodoList'

function App() {
  const [todos, setTodos] = useState([])

  const addTodo = (text) => {
    if (text.trim() === '') return
    const newTodo = {
      id: Date.now(),
      text: text,
      completed: false
    }
    setTodos([newTodo, ...todos])
  }

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id))
  }

  const toggleTodo = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ))
  }

  const updateTodo = (id, text) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, text } : todo
    ))
  }

  const clearCompleted = () => {
    setTodos(todos.filter(todo => !todo.completed))
  }

  const remainingCount = todos.filter(todo => !todo.completed).length
  const completedCount = todos.length - remainingCount

  return (
    <>
      <Header />
      <div className="container mt-5">
        <AddTodo onAdd={addTodo} />
        <TodoList
          todos={todos}
          onDelete={deleteTodo}
          onToggle={toggleTodo}
          onUpdate={updateTodo}
          clearCompleted={clearCompleted}
          remainingCount={remainingCount}
          completedCount={completedCount}
        />
      </div>
    </>
  )
}

export default App
