function TaskList({ tasks, onDelete, onToggle, onEdit }) {
  
  if (tasks.length === 0) {
    return (
      <div className="empty-message">
        <p>No tasks yet! Add one above to get started.</p>
      </div>
    );
  }

  return (
    <div className="task-list">
      {/* TODO: Map through tasks and render TaskItem components */}
      {/* Pass task, onDelete, onToggle, onEdit as props */}
      {/* Don't forget the key prop! */}
    </div>
  );
}

export default TaskList;