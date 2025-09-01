import { useState } from "react"
import { FaTrash, FaEdit, FaSave } from "react-icons/fa"

export default function TaskItem({ task, onDelete, onToggle, onEdit }) {
  const [isEditing, setIsEditing] = useState(false)
  const [newText, setNewText] = useState(task.text)

  const handleSave = () => {
    if (!newText.trim()) return
    onEdit(newText)
    setIsEditing(false)
  }

  return (
    <li className="animate-fadeIn flex items-center justify-between rounded-xl border border-red-600 px-4 py-3 shadow-md bg-black/70 hover:bg-red-950/30 transition">
      <div className="flex items-center gap-3">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={onToggle}
          className="h-5 w-5 accent-red-600"
        />

        {isEditing ? (
          <input
            type="text"
            value={newText}
            onChange={(e) => setNewText(e.target.value)}
            className="border border-red-600 bg-black text-red-200 rounded px-2 py-1"
          />
        ) : (
          <span
            className={`${
              task.completed
                ? "line-through text-gray-500"
                : "text-red-200"
            } font-semibold tracking-wide`}
          >
            {task.text}
          </span>
        )}
      </div>

      <div className="flex gap-3">
        {isEditing ? (
          <button
            onClick={handleSave}
            className="text-green-500 hover:text-green-400 transition"
          >
            <FaSave />
          </button>
        ) : (
          <button
            onClick={() => setIsEditing(true)}
            className="text-blue-500 hover:text-blue-400 transition"
          >
            <FaEdit />
          </button>
        )}
        <button
          onClick={onDelete}
          className="text-red-600 hover:text-red-400 transition"
        >
          <FaTrash />
        </button>
      </div>
    </li>
  )
}
