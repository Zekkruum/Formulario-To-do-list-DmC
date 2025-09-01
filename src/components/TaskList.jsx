import TaskItem from "./TaskItem"

export default function TaskList({ tasks, onDelete, onToggle, onEdit }) {
  return (
    <ul className="space-y-3">
      {tasks.map((t, i) => (
        <TaskItem
          key={i}
          task={t}
          onDelete={() => onDelete(i)}
          onToggle={() => onToggle(i)}
          onEdit={(newText) => onEdit(i, newText)}
        />
      ))}
    </ul>
  )
}
