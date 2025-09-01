import { useState } from "react"
import { FaPlus } from "react-icons/fa"

export default function TaskForm({ onAdd }) {
  const [task, setTask] = useState("")

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!task.trim()) return
    onAdd(task)
    setTask("")
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex gap-2 items-center mb-6"
    >
      <input
        type="text"
        placeholder="Escribe tu misión..."
        value={task}
        onChange={(e) => setTask(e.target.value)}
        className="flex-1 border-2 border-red-700 bg-black text-red-200 rounded-xl px-4 py-2 shadow-inner focus:outline-none focus:ring-2 focus:ring-red-600 placeholder-gray-500"
      />
      <button
        type="submit"
        className="hover:scale-110 hover:shadow-[0_0_15px_rgba(255,0,0,0.6)] transition flex items-center gap-2 rounded-xl bg-red-700 px-4 py-2 text-white font-bold hover:bg-red-800 active:scale-95 transition shadow-[0_0_10px_rgba(255,0,0,0.6)]"
      >
        <FaPlus /> Añadir
      </button>
    </form>
  )
}
