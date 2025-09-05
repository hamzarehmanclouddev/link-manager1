import React from 'react'
import { Trash2 } from 'lucide-react'

interface TodoItemProps {
  todo: string
  onRemove: () => void
}

function TodoItem({ todo, onRemove }: TodoItemProps) {
  return (
    <li className="flex items-center justify-between p-2 border-b last:border-b-0">
      <span>{todo}</span>
      <button onClick={onRemove} className="text-red-500 hover:text-red-600">
        <Trash2 size={18} />
      </button>
    </li>
  )
}

export default TodoItem
