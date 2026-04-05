import React, { useState } from 'react'

function TodoItem({ todo, onDelete, onToggle, onUpdate }) {
  const [isEditing, setIsEditing] = useState(false)
  const [editText, setEditText] = useState(todo.text)

  const handleSave = () => {
    const nextText = editText.trim()
    if (nextText === '') return
    onUpdate(todo.id, nextText)
    setIsEditing(false)
  }

  const handleCancel = () => {
    setEditText(todo.text)
    setIsEditing(false)
  }

  return (
    <li className="list-group-item">
      <div className="d-flex align-items-center justify-content-between gap-3">
        <div className="d-flex align-items-center flex-grow-1 gap-3">
          <input
            type="checkbox"
            className="form-check-input"
            checked={todo.completed}
            onChange={() => onToggle(todo.id)}
          />

          {isEditing ? (
            <input
              type="text"
              className="form-control"
              value={editText}
              onChange={(e) => setEditText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSave()}
            />
          ) : (
            <span
              style={{
                textDecoration: todo.completed ? 'line-through' : 'none',
                color: todo.completed ? '#6c757d' : '#000'
              }}
            >
              {todo.text}
            </span>
          )}
        </div>

        <div className="btn-group btn-group-sm" role="group">
          {isEditing ? (
            <>
              <button className="btn btn-success" onClick={handleSave}>
                Save
              </button>
              <button className="btn btn-secondary" onClick={handleCancel}>
                Cancel
              </button>
            </>
          ) : (
            <>
              <button className="btn btn-outline-primary" onClick={() => setIsEditing(true)}>
                Edit
              </button>
              <button className="btn btn-danger" onClick={() => onDelete(todo.id)}>
                Delete
              </button>
            </>
          )}
        </div>
      </div>
    </li>
  )
}

export default TodoItem
