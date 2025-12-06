/**
 * Dashboard Page Component
 * 
 * The main page of the app where users can:
 * - View their tasks for a selected date
 * - Create, edit, and delete tasks
 * - Toggle task completion
 * - See completion summary
 */

import { useState, useEffect, useCallback } from 'react'
import { useAuth } from '../context/AuthContext'
import { supabase } from '../lib/supabase'
import TaskForm from '../components/TaskForm'
import TaskList from '../components/TaskList'

const Dashboard = () => {
  // State
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedDate, setSelectedDate] = useState(getTodayDate())
  const [editingTask, setEditingTask] = useState(null)
  const [error, setError] = useState('')

  // Auth context
  const { user, signOut } = useAuth()

  /**
   * Get today's date in YYYY-MM-DD format
   */
  function getTodayDate() {
    return new Date().toISOString().split('T')[0]
  }

  /**
   * Format date for display (e.g., "December 6, 2024")
   */
  function formatDateDisplay(dateString) {
    const date = new Date(dateString + 'T00:00:00')
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
  }

  /**
   * Fetch tasks for the selected date from Supabase
   */
  const fetchTasks = useCallback(async () => {
    setLoading(true)
    setError('')

    const { data, error } = await supabase
      .from('tasks')
      .select('*')
      .eq('user_id', user.id)
      .eq('date', selectedDate)
      .order('created_at', { ascending: true })

    if (error) {
      setError('Failed to load tasks: ' + error.message)
      setTasks([])
    } else {
      setTasks(data || [])
    }

    setLoading(false)
  }, [user.id, selectedDate])

  // Fetch tasks when component mounts or date changes
  useEffect(() => {
    fetchTasks()
  }, [fetchTasks])

  /**
   * Create a new task
   */
  const handleCreateTask = async (taskData) => {
    const { error } = await supabase.from('tasks').insert({
      user_id: user.id,
      title: taskData.title,
      description: taskData.description || null,
      date: taskData.date,
      is_completed: false,
    })

    if (error) {
      throw new Error('Failed to create task: ' + error.message)
    }

    // Refresh tasks list
    fetchTasks()
  }

  /**
   * Update an existing task
   */
  const handleUpdateTask = async (taskData) => {
    const { error } = await supabase
      .from('tasks')
      .update({
        title: taskData.title,
        description: taskData.description || null,
        date: taskData.date,
      })
      .eq('id', editingTask.id)

    if (error) {
      throw new Error('Failed to update task: ' + error.message)
    }

    setEditingTask(null)
    fetchTasks()
  }

  /**
   * Toggle task completion status
   */
  const handleToggleTask = async (taskId, isCompleted) => {
    const { error } = await supabase
      .from('tasks')
      .update({ is_completed: isCompleted })
      .eq('id', taskId)

    if (error) {
      setError('Failed to update task: ' + error.message)
      return
    }

    // Update local state for immediate feedback
    setTasks((prev) =>
      prev.map((task) =>
        task.id === taskId ? { ...task, is_completed: isCompleted } : task
      )
    )
  }

  /**
   * Delete a task
   */
  const handleDeleteTask = async (taskId) => {
    // Confirm deletion
    if (!window.confirm('Are you sure you want to delete this task?')) {
      return
    }

    const { error } = await supabase.from('tasks').delete().eq('id', taskId)

    if (error) {
      setError('Failed to delete task: ' + error.message)
      return
    }

    // Update local state
    setTasks((prev) => prev.filter((task) => task.id !== taskId))
  }

  /**
   * Handle logout
   */
  const handleLogout = async () => {
    await signOut()
  }

  // Calculate completion stats
  const completedCount = tasks.filter((t) => t.is_completed).length
  const totalCount = tasks.length

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-xl font-bold text-gray-900">Daily Task Tracker</h1>
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-600 hidden sm:block">
              {user.email}
            </span>
            <button
              onClick={handleLogout}
              className="text-sm text-gray-600 hover:text-gray-900 font-medium"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* Error Message */}
        {error && (
          <div className="bg-red-50 text-red-600 p-4 rounded-lg mb-6">
            {error}
            <button
              onClick={() => setError('')}
              className="ml-2 text-red-800 hover:text-red-900"
            >
              ✕
            </button>
          </div>
        )}

        {/* Date Selector and Summary */}
        <div className="bg-white p-6 rounded-lg shadow mb-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            {/* Date Picker */}
            <div>
              <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-1">
                Select Date
              </label>
              <input
                id="date"
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            {/* Quick Date Buttons */}
            <div className="flex gap-2">
              <button
                onClick={() => setSelectedDate(getTodayDate())}
                className={`px-3 py-1 text-sm rounded-md ${
                  selectedDate === getTodayDate()
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Today
              </button>
            </div>
          </div>

          {/* Date Display and Summary */}
          <div className="mt-4 pt-4 border-t border-gray-200">
            <p className="text-lg font-medium text-gray-900">
              {formatDateDisplay(selectedDate)}
            </p>
            <p className="text-sm text-gray-600 mt-1">
              {totalCount === 0 ? (
                'No tasks scheduled'
              ) : (
                <>
                  Completed{' '}
                  <span className="font-semibold text-blue-600">
                    {completedCount} of {totalCount}
                  </span>{' '}
                  tasks
                  {completedCount === totalCount && totalCount > 0 && (
                    <span className="ml-2 text-green-600">🎉 All done!</span>
                  )}
                </>
              )}
            </p>
          </div>
        </div>

        {/* Two Column Layout on larger screens */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Task Form */}
          <div className="lg:col-span-1">
            <TaskForm
              onSubmit={editingTask ? handleUpdateTask : handleCreateTask}
              initialData={editingTask}
              onCancel={editingTask ? () => setEditingTask(null) : null}
            />
          </div>

          {/* Task List */}
          <div className="lg:col-span-2">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Tasks for {selectedDate === getTodayDate() ? 'Today' : formatDateDisplay(selectedDate)}
            </h2>
            <TaskList
              tasks={tasks}
              loading={loading}
              onToggle={handleToggleTask}
              onEdit={setEditingTask}
              onDelete={handleDeleteTask}
            />
          </div>
        </div>
      </main>
    </div>
  )
}

export default Dashboard
