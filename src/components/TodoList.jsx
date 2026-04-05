import React from 'react'
import TodoItem from './TodoItem'

function TodoList({ todos, onDelete, onToggle, onUpdate, clearCompleted, remainingCount, completedCount }) {
  if (todos.length === 0) {
    return (
      <div className="alert alert-info text-center" role="alert">
        No todos yet! Add one to get started.
      </div>
    )
  }

  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <div>
          <strong>{remainingCount}</strong> remaining
          {completedCount > 0 && ` · ${completedCount} completed`}
        </div>
        <button
          type="button"
          className="btn btn-outline-danger btn-sm"
          onClick={clearCompleted}
          disabled={completedCount === 0}
        >
          Clear completed
        </button>
      </div>
      <ul className="list-group">
        {todos.map(todo => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onDelete={onDelete}
            onToggle={onToggle}
            onUpdate={onUpdate}
          />
        ))}
      </ul>
    </>
  )
}

export default TodoList
