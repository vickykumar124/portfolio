import { useState } from "react"

export default function Todo() {
  const [task, setTask] = useState("")
  const [tasks, setTasks] = useState([])

  const addTask = () => {
    if (task.trim() === "") return
    setTasks([...tasks, { text: task, completed: false }])
    setTask("")
  }

  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index))
  }

  const toggleTask = (index) => {
    const updated = [...tasks]
    updated[index].completed = !updated[index].completed
    setTasks(updated)
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center p-6">
      <h1 className="text-3xl font-bold mb-6">To-Do List</h1>

      <div className="flex gap-2 mb-6">
        <input
          type="text"
          placeholder="Enter task..."
          value={task}
          onChange={(e) => setTask(e.target.value)}
          className="px-4 py-2 rounded bg-gray-800 border border-gray-700"
        />
        <button
          onClick={addTask}
          className="px-4 py-2 bg-blue-600 rounded hover:bg-blue-700"
        >
          Add
        </button>
      </div>

      <ul className="w-full max-w-md">
        {tasks.map((t, index) => (
          <li
            key={index}
            className="flex justify-between items-center bg-gray-800 p-3 mb-2 rounded"
          >
            <span
              onClick={() => toggleTask(index)}
              className={`cursor-pointer ${
                t.completed ? "line-through text-gray-400" : ""
              }`}
            >
              {t.text}
            </span>
            <button
              onClick={() => deleteTask(index)}
              className="text-red-500 hover:text-red-700"
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
