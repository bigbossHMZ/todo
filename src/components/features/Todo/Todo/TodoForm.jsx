import React, { useState } from 'react';


export default function TodoForm({ handleCancelBtn, handleTodoCreation }) {
    const [todoCreate, setTodoCreate] = useState({
        "title": "",
        "description": "",
        "date": ""
    })

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!todoCreate.title)
            return;

        try {
            await handleTodoCreation(todoCreate);
        } catch (error) {
            console.error("An error has occurred while creating todo.", error);
        }

    }

    return <div className="todo-form">
        <form onSubmit={handleSubmit}>
            <TodoFormTitleInput
                value={todoCreate.title}
                onChange={(e) => setTodoCreate({ ...todoCreate, title: e.target.value })}
            />
            <TodoFormDescriptionInput
                value={todoCreate.description}
                onChange={(e) => setTodoCreate({ ...todoCreate, description: e.target.value })}
            />
            <div className="todo-form-footer">
                <TodoDate
                    value={todoCreate.date}
                    onChange={(e) => setTodoCreate({ ...todoCreate, date: e.target.value })}
                />
                <div className="todo-form-buttons">
                    <button
                        className="todo-form-cancel-btn"
                        onClick={handleCancelBtn}
                    >cancel</button>
                    <button
                        type='submit'
                        className="todo-form-add-btn">
                        Add
                    </button>
                </div>
            </div>
        </form>
    </div>
}

function TodoFormTitleInput({ value, onChange }) {
    return <input
        className="todo-form-title-input"
        type="text"
        placeholder="Task name here..."
        value={value}
        onChange={onChange}
    />
}

function TodoFormDescriptionInput({ value, onChange }) {
    return <textarea
        className="todo-form-description-input"
        placeholder="Description"
        value={value}
        onChange={onChange}
    />
}
