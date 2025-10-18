function About() {
  return (
    <div className="about-page">
      <h1>About Task Manager</h1>
      <div className="about-content">
        <p>
          This Task Manager application helps you organize your daily tasks efficiently.
        </p>
        <h3>Features:</h3>
        <ul>
          <li>✅ Add, edit, and delete tasks</li>
          <li>📊 View detailed statistics</li>
          <li>💾 Automatic data persistence</li>
          <li>🎯 Track completion progress</li>
        </ul>
        <h3>Technologies Used:</h3>
        <ul>
          <li>React 18</li>
          <li>React Router v6</li>
          <li>Local Storage API</li>
          <li>Modern CSS</li>
        </ul>
      </div>
    </div>
  );
}

export default About;