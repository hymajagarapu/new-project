
import { useState } from "react";
import "./App.css";

function App() {


  const [task, setTask] = useState("");


  const [tasks, setTasks] = useState([]);


  function handleChange(event) {
    setTask(event.target.value);
  }


  function addTask() {

    if (task.trim() === "") {
      alert("Please enter a task");
      return;
    }

    setTasks([...tasks, task]);

    setTask("");
  }


  return (

    <div className="container">

      <h1>TaskFlow</h1>

      <p>My Task Manager</p>

      <div className="task-input">

        <input
          type="text"
          placeholder="Enter your task"
          value={task}
          onChange={handleChange}
        />

        <button onClick={addTask}>
          Add Task
        </button>

      </div>

      <h2>My Tasks ({tasks.length})</h2>

      <div className="task-list">

        {tasks.map((item, index) => (

          <div className="task-item" key={index}>
            {item}
          </div>

        ))}

      </div>

    </div>

  );

}

export default App;
