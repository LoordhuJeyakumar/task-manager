import { useEffect, useState } from 'react';

function Statistics({ tasks }) {
  const [stats, setStats] = useState({
    total: 0,
    completed: 0,
    pending: 0,
    completionRate: 0,
  });

  // TODO: useEffect to calculate stats whenever tasks change
  useEffect(() => {
    const total = tasks.length;
    const completed = tasks.filter(task => task.completed).length;
    const pending = total - completed;
    const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;

    setStats({
      total,
      completed,
      pending,
      completionRate,
    });
  }, [tasks]); // Recalculate when tasks change

  // Get recent tasks (last 5)
  const recentTasks = [...tasks]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5);

  return (
    <div className="statistics-page">
      <h1>Task Statistics</h1>

      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Tasks</h3>
          <div className="number">{stats.total}</div>
          <p>All time tasks created</p>
        </div>

        <div className="stat-card">
          <h3>Completed</h3>
          <div className="number">{stats.completed}</div>
          <p>Tasks finished</p>
        </div>

        <div className="stat-card">
          <h3>Pending</h3>
          <div className="number">{stats.pending}</div>
          <p>Tasks remaining</p>
        </div>

        <div className="stat-card">
          <h3>Completion Rate</h3>
          <div className="number">{stats.completionRate}%</div>
          <p>Overall progress</p>
        </div>
      </div>

      <div className="progress-section">
        <h3>Overall Progress</h3>
        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${stats.completionRate}%` }}
          >
            {stats.completionRate > 10 && `${stats.completionRate}%`}
          </div>
        </div>
      </div>

      <div className="recent-tasks">
        <h3>Recent Tasks</h3>
        {recentTasks.length === 0 ? (
          <p>No tasks yet!</p>
        ) : (
          recentTasks.map(task => (
            <div key={task.id} className="recent-task-item">
              <span className={task.completed ? 'completed' : ''}>
                {task.text}
              </span>
              <span>{task.completed ? '✅ Done' : '⏳ Pending'}</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Statistics;