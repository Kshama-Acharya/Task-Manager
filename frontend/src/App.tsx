
import { useState, useEffect } from 'react'
import './App.css'

// Task data structure
interface Task {
  _id: string
  title: string
  description: string
  dueDate: string
  priority: string
  status: string
}

const API_URL = 'http://localhost:5000/api/tasks'

function App() {

  // Store tasks
  const [tasks, setTasks] = useState<Task[]>([])

  // Form input states
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [dueDate, setDueDate] = useState('')
  const [priority, setPriority] = useState('Medium')
  const [currentFilter, setCurrentFilter] = useState('All')

  // Loading and error states
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Fetch tasks from MongoDB
  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const response = await fetch(API_URL)

        if (!response.ok) {
          throw new Error('Unable to fetch tasks')
        }

        const data = await response.json()
        setTasks(data)

      } catch (err) {
        setError('Unable to connect to server. Please try again.')
      } finally {
        setLoading(false)
      }
    }

    fetchTasks()
  }, [])

  // Add new task
  const handleAddTask = async () => {

    if (title.trim().length < 3) {
      setError('Task title must contain at least 3 characters.')
      return
    }

    setError('')

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          title: title.trim(),
          description: description.trim(),
          dueDate,
          priority,
          status: 'Pending'
        })
      })

      const newTask = await response.json()

      if (!response.ok) {
        throw new Error(newTask.message || 'Unable to add task')
      }

      setTasks([...tasks, newTask])

      // Clear form
      setTitle('')
      setDescription('')
      setDueDate('')
      setPriority('Medium')

    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to add task')
    }
  }

  // Edit task
  const handleEditTask = async (task: Task) => {

    const updatedTitle = prompt('Enter new task title:', task.title)

    if (updatedTitle === null || updatedTitle.trim().length < 3) {
      return
    }

    const updatedDescription = prompt(
      'Enter new description:',
      task.description
    )

    if (updatedDescription === null) {
      return
    }

    setError('')

    try {
      const response = await fetch(`${API_URL}/${task._id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          title: updatedTitle.trim(),
          description: updatedDescription.trim()
        })
      })

      const updatedTask = await response.json()

      if (!response.ok) {
        throw new Error(updatedTask.message || 'Unable to update task')
      }

      setTasks(tasks.map(t =>
        t._id === task._id ? updatedTask : t
      ))

    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to update task')
    }
  }

  // Mark task as completed
  const handleCompleteTask = async (task: Task) => {

    setError('')

    try {
      const response = await fetch(`${API_URL}/${task._id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ status: 'Completed' })
      })

      const updatedTask = await response.json()

      if (!response.ok) {
        throw new Error(updatedTask.message || 'Unable to complete task')
      }

      setTasks(tasks.map(t =>
        t._id === task._id ? updatedTask : t
      ))

    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to complete task')
    }
  }

  // Delete task
  const handleDeleteTask = async (task: Task) => {

    setError('')

    try {
      const response = await fetch(`${API_URL}/${task._id}`, {
        method: 'DELETE'
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.message || 'Unable to delete task')
      }

      setTasks(tasks.filter(t => t._id !== task._id))

    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to delete task')
    }
  }

  // Get today's date
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  // Filter tasks
const filteredTasks = tasks.filter(task => {
  if (currentFilter === 'Pending') {
    return task.status === 'Pending'
  }

  if (currentFilter === 'Completed') {
    return task.status === 'Completed'
  }

  return true
})
  // Count overdue tasks
  const overdueTasks = tasks.filter(task =>
    task.status === 'Pending' &&
    task.dueDate !== '' &&
    new Date(task.dueDate + 'T00:00:00') < today
  ).length

  return (
    <div className="app">

      <header>
        <h1>Task Manager</h1>
        <p>Organise your day, one task at a time.</p>
      </header>

      <main>
        <h2>Dashboard Overview</h2>
        <p>Track your productivity and manage your tasks.</p>

        {/* Dashboard Cards */}
        <div className="stats-container">

          <div className="stat-card">
            <h3>Total Tasks</h3>
            <span>{tasks.length}</span>
          </div>

          <div className="stat-card">
            <h3>Pending</h3>
            <span>{tasks.filter(task => task.status === 'Pending').length}</span>
          </div>

          <div className="stat-card">
            <h3>Completed</h3>
            <span>{tasks.filter(task => task.status === 'Completed').length}</span>
          </div>

          <div className="stat-card">
            <h3>Overdue</h3>
            <span>{overdueTasks}</span>
          </div>

        </div>

        {/* Add Task Form */}
        <section className="task-form">

          <h2>Add New Task</h2>

          <input
            type="text"
            placeholder="Enter task title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <textarea
            placeholder="Enter task description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <div className="form-row">

            <div>
              <label>Due Date</label>
              <input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
              />
            </div>

            <div>
              <label>Priority</label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
            </div>

          </div>

          <button
            type="button"
            className="add-button"
            onClick={handleAddTask}
          >
            Add Task
          </button>

        </section>

       {/* Task List */}
<section className="task-list">

  <h2>My Tasks</h2>

  <div className="filter-buttons">

    {['All', 'Pending', 'Completed'].map(filter => (
      <button
        key={filter}
        className={currentFilter === filter ? 'active' : ''}
        onClick={() => setCurrentFilter(filter)}
      >
        {filter}
      </button>
    ))}

  </div>

          {error && <p className="error-message">{error}</p>}

         {loading ? (
  <p>Loading tasks...</p>
) : tasks.length === 0 ? (
  <p className="empty-message">No tasks added yet.</p>
) : filteredTasks.length === 0 ? (
  <p className="empty-message">
    No {currentFilter.toLowerCase()} tasks found.
  </p>
) : (
  filteredTasks.map(task => (
             <div
  className="task-card"
  key={task._id}
  style={
    task.status === 'Pending' &&
    task.dueDate !== '' &&
    new Date(task.dueDate + 'T00:00:00') < today
      ? {
          backgroundColor: '#fff0f0',
          border: '2px solid red',
          borderLeft: '7px solid red'
        }
      : {}
  }
>

                <h3>{task.title}</h3>
                {task.status === 'Pending' &&
                task.dueDate !== '' &&
                new Date(task.dueDate + 'T00:00:00') < today && (
                <p className="overdue-label">⚠ Overdue</p>
                )}

                <p>{task.description}</p>

                <p>Due Date: {task.dueDate || 'Not specified'}</p>

                <p>Priority: {task.priority}</p>

                <p>Status: {task.status}</p>

                <div className="task-actions">

                  <button onClick={() => handleEditTask(task)}>
                    Edit
                  </button>

                  {task.status === 'Pending' && (
                    <button onClick={() => handleCompleteTask(task)}>
                      Complete
                    </button>
                  )}

                  <button onClick={() => handleDeleteTask(task)}>
                    Delete
                  </button>

                </div>

              </div>
            ))

          )}

        </section>

      </main>

    </div>
  )
}

export default App
