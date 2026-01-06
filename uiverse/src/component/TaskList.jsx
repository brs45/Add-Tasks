

import TaskItems from "./TaskItem";



 function TaskList({tasks, onDelete}){
      if(tasks.length==0){
        return <p>No tasks found</p>;
      }

     return(
       <ul>
        { tasks.map(task=>(

              <TaskItems
                 key={task.id}
                 task={task}
                 onDelete={onDelete}
               />
        ))
             
        }

     </ul>     


     )

 }


export default TaskList;









