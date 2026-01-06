

function TaskItems({task, onDelete}){
     
   return(

      <li>
          {task.text}
          <button onClick={()=> onDelete(task.id)}>delet</button>
      </li>
   )

}


export default TaskItems;






