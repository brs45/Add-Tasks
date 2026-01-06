function TaskForm({ taskText, setTaskText, onAdd }) {
  return (
    <div>
      <form onSubmit={onAdd}>
        <input
          type="text"
          value={taskText}
          onChange={(e) => setTaskText(e.target.value)}
        />
        <button>Add</button>
      </form>
    </div>
  );
}

export default TaskForm;
