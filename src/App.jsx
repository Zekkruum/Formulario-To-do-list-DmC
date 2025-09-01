import { useState } from "react"
import TaskForm from "./components/TaskForm"
import TaskList from "./components/TaskList"
import music from "./assets/backgroundMusic.mp3"
import BackgroundMusic from "./components/BackgroundMusic"

export default function App() {
  const [tasks, setTasks] = useState([])

  const addTask = (text) => {
    setTasks([...tasks, { text, completed: false }])
  }

  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index))
  }

  const toggleTask = (index) => {
    setTasks(
      tasks.map((t, i) =>
        i === index ? { ...t, completed: !t.completed } : t
      )
    )
  }

  const editTask = (index, newText) => {
    setTasks(
      tasks.map((t, i) => (i === index ? { ...t, text: newText } : t))
    )
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-red-950 grid place-items-center p-6 font-mono">
      <BackgroundMusic src={music}></BackgroundMusic>
      <section className="w-full max-w-2xl rounded-2xl border-2 border-red-700 bg-black/90 p-8 shadow-[0_0_25px_rgba(255,0,0,0.6)]">
        <h1 className="text-5xl font-extrabold text-center text-red-600 drop-shadow-[0_0_10px_rgba(255,0,0,0.8)] mb-8">
          DmC To-Do List
        </h1>
        <TaskForm onAdd={addTask} />
        <div className="flex justify-between items-center mb-6">
          <p className="text-yellow-300 font-semibold">
            Misiones: {tasks.length}
          </p>
          <button
            onClick={() => setTasks([])}
            className="hover:scale-110 hover:shadow-[0_0_15px_rgba(255,0,0,0.6)] transition px-3 py-1 bg-red-700 text-white rounded hover:bg-red-800 transition"
          >
            Limpiar todo
          </button>
        </div>
        <TaskList
          tasks={tasks}
          onDelete={deleteTask}
          onToggle={toggleTask}
          onEdit={editTask}
        />
      </section>
    </main>
  )
}
