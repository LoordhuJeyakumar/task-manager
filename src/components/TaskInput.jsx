import { useState, useRef, useEffect } from 'react';

function TaskInput({ onAddTask }) {
  const [inputValue, setInputValue] = useState('');
  
  // TODO: Create a ref for the input element
  const inputRef = useRef(null);

  // TODO: useEffect to focus input on component mount
  useEffect(() => {
    // Add your code here to focus the input
    // Hint: inputRef.current.focus()
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // TODO: Add validation - don't allow empty tasks
    if (inputValue.trim() === '') {
      // TODO: Add alert or show error message
      return;
    }
    
    onAddTask(inputValue);
    setInputValue('');
    
    // TODO: Focus input again after submission
    // Hint: use the ref
  };

  const handleChange = (e) => {
    setInputValue(e.target.value);
  };

  return (
    <form className="task-input-form" onSubmit={handleSubmit}>
      <input
        ref={inputRef} // TODO: Attach ref here
        type="text"
        value={inputValue}
        onChange={handleChange}
        placeholder="Enter a new task..."
      />
      <button type="submit">Add Task</button>
    </form>
  );
}

export default TaskInput;