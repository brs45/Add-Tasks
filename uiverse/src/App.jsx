import Header from "./component/Header";
import { useState,useEffect} from "react";
import TaskForm from "./component/TaskForm";
import TaskList from "./component/TaskList";

function App() {
  const [tasks, setTasks] = useState([]);
  const [taskText, setTaskText] = useState("");
  const [search, setSearch] = useState("");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    },1000);
  }, []);



   function handleAddTask(e){
      e.preventDefault();
      if(taskText.trim()==="") return;

        const newTask={
           id:Date.now(),
           text:taskText,
           completed:false,
        }


      setTasks([...tasks, newTask]);
      setTaskText("");
   }

   function handleDelete(id){
          setTasks(tasks.filter(task=>task.id!==id));
   }

   const filteredTasks =tasks.filter(task =>
    task.text.toLowerCase().includes(search.toLowerCase())
    );

    if (loading) return <p>Loading...</p>;
    if (error) return <p>Something went wrong</p>;


    return (
      <div className="app-wrapper">
        <div className="app">
          <Header title="Taskflow" />
    
          <TaskForm
            taskText={taskText}
            setTaskText={setTaskText}
            onAdd={handleAddTask}
          />
    
          <p className="count">Total Tasks: {tasks.length}</p>
    
          <TaskList
            tasks={tasks}
            onDelete={handleDelete}
          />
        </div>
      </div>
    )
    
}



export default App;








