/**
 * Task List Component
 * 
 * Displays a list of tasks with loading and empty states.
 * Handles task actions (toggle, edit, delete) through props.
 */

import TaskItem from './TaskItem'

const TaskList = ({ tasks, loading, onToggle, onEdit, onDelete }) => {
  // Loading state
  if (loading) {
    return (
      <div className="text-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
        <p className="mt-2 text-gray-600">Loading tasks...</p>
      </div>
    )
  }

  // Empty state
  if (tasks.length === 0) {
    return (
      <div className="text-center py-8 bg-white rounded-lg shadow">
        <div className="text-gray-400 text-5xl mb-4">📝</div>
        <h3 className="text-lg font-medium text-gray-900">No tasks yet</h3>
        <p className="text-gray-600 mt-1">
          Add your first task using the form above!
        </p>
      </div>
    )
  }

  // Task list
  return (
    <div className="space-y-3">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={onToggle}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  )
}

export default TaskList
