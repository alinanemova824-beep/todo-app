import { useState } from 'react';

function AddTaskForm({ onAdd }) {
    const [text, setText] = useState('');
    const handleSubmit = (e) => {
        e.preventDefault();
        if (!text.trim()) return;
        onAdd(text.trim());
        setText('');
    };
    return (
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                placeholder="Новая задача..."
                value={text}
                onChange={(e) => setText(e.target.value)}
            />
            <button type="submit">Добавить</button>
        </form>
    );
}

export default AddTaskForm;