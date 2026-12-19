import Task from './Task';
function TaskList({ tasks, onDelete, onToggle, onEdit }) {
    return (
        <ul>
            {tasks.map((task) => (
                <Task
                    key={task.id}
                    task={task}
                    onDelete={onDelete}
                    onToggle={onToggle}
                    onEdit={onEdit}
                />
            ))}
        </ul>
    );
}

export default TaskList;