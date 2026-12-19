import { useState } from 'react';

function Task({ task, onDelete, onToggle, onEdit }) {
    const [isEditing, setIsEditing] = useState(false);
    const [newText, setNewText] = useState(task.text);
    const handleSave = () => {
        if (!newText.trim()) return;
        onEdit(task.id, newText.trim());
        setIsEditing(false);
    };
    return (
        <li className={task.completed ? 'completed' : ''}>
            <input
                type="checkbox"
                checked={task.completed}
                onChange={() => onToggle(task.id)}
            />
            {isEditing ? (
                <>
                    <input
                        type="text"
                        value={newText}
                        onChange={(e) => setNewText(e.target.value)}
                    />
                    <button onClick={handleSave}>Сохранить</button>
                </>
            ) : (
                <>
                    <span>{task.text}</span>
                    <button onClick={() => setIsEditing(true)}>Редактировать</button>
                </>
            )}
            <button onClick={() => onDelete(task.id)}>Удалить</button>
        </li>
    );
}

export default Task;