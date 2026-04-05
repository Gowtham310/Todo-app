import React from 'react'
import TodoItem from './TodoItem'

function TodoList({ todos, onDelete, onToggle }) {
  if (todos.length === 0) {
    return (
      <div className="alert alert-info text-center" role="alert">
        No todos yet! Add one to get started. 
      </div>
    )
  }

  return (
    <ul className="list-group">
      {todos.map(todo => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onDelete={onDelete}
          onToggle={onToggle}
        />
      ))}
    </ul>
  )
}

export default TodoList
