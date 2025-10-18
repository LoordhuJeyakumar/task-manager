import TaskInput from '../components/TaskInput';
import TaskList from '../components/TaskList';

function Home({ tasks, onAddTask, onDeleteTask, onToggleComplete, onEditTask }) {
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(task => task.completed).length;
  const pendingTasks = totalTasks - completedTasks;

  return (
    <div className="home-page">
      <h1>My Tasks</h1>
      
      <TaskInput onAddTask={onAddTask} />
      
      <TaskList
        tasks={tasks}
        onDelete={onDeleteTask}
        onToggle={onToggleComplete}
        onEdit={onEditTask}
      />
      
      <div className="quick-stats">
        <div className="stat-item">
          <div className="stat-number">{totalTasks}</div>
          <div className="stat-label">Total Tasks</div>
        </div>
        <div className="stat-item">
          <div className="stat-number">{completedTasks}</div>
          <div className="stat-label">Completed</div>
        </div>
        <div className="stat-item">
          <div className="stat-number">{pendingTasks}</div>
          <div className="stat-label">Pending</div>
        </div>
      </div>
    </div>
  );
}

export default Home;