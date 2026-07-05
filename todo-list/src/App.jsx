import {useState,useEffect} from "react";
import "./App.css";
function App(){
  const [task,setTask] = useState("");
  const [tasks,setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("tasks");
    return savedTasks ? JSON.parse(savedTasks) : [];
  });
  useEffect(() => {
    localStorage.setItem("tasks",JSON.stringify(tasks));
  }, [tasks]);
  function addTask(){
    if(task.trim() === "") return;
    setTasks([
      ...tasks,{text:task,completed:false,id:Date.now()},
    ]);
    setTask("");
  }
  function deleteTask(id){
    // const updatedTasks = tasks.filter((_, i) => i !== index);
    setTasks(tasks.filter((item) => item.id !== id));
    }
    function toggleComplete(id) {
      setTasks(
        tasks.map((item) => 
          item.id === id
            ? {...item,completed:!item.completed}
            :item
        )
      );
    }
  return (
    <div className="container">
      <h1>To-Do List</h1>
      <div className="input-box">
      <input 
        type="text"
        placeholder="Enter a task..."
        value={task}
        onChange={(e) => setTask(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && addTask()}
        />
    <button onClick={addTask}>Add Task</button>
    </div>
    <ul>
      {tasks.map((item) => (
        <li key={item.id} className="card">
          <span
            className={item.completed ? "done" : ""}
            onClick={() => toggleComplete(item.id)}
          >
            {item.text}
          </span>

          <div className="btns">
           <button 
            className="complete"
            onClick={() => toggleComplete(item.id)}>
            Complete
            </button>
            <button
             className="delete"
             onClick={() => deleteTask(item.id)}>
             Delete
             </button>
          </div>
        </li>
      ))}
    </ul>
    </div>
  );
}
export default App;