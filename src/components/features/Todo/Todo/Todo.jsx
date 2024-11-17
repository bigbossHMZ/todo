import '@/types/types';
import React, { useState } from 'react';

/**
 * @param {string | number | Date} inputDate
 */
function checkDateTense(inputDate) {
    const today = new Date();
    const date = new Date(inputDate);

    const todayString = today.toISOString().split('T')[0];

    today.setHours(0, 0, 0, 0);
    date.setHours(0, 0, 0, 0);

    return {
        isToday: inputDate === todayString,
        isPast: date < today,
        isFuture: date > today
    }
}

/**
    * React component
    *
    * A todo item.
    *
    * Renders a todo item, with it's information and update/delete action.
    *
    * @param {object} props
    * @param {Todo} props.todo - Object containing todo to render.
    * @param {function(number): Promise<Todo>} props.deleteTodo - function to delete a todo by its ID.
    * @param {function(number, TodoUpdate): Promise<Todo>} props.updateTodo - function to update a todo by its ID and updated data.
    * @returns
 */
export default function Todo({ todo, deleteTodo, updateTodo }) {
    const [todoUpdate, setTodoUpdate] = useState({
        "date": null,
        "title": null,
        "description": null
        // add description and title.
    });

    const handleRemoveTodo = () => {
        try {
            deleteTodo(todo.id);
        } catch (error) {
            console.error("An error has occurred while deleting todo.", error)
        }
    }

    // should handle description and title in the future too.
    const handleUpdateTodo = async () => {
        try {
            await updateTodo(todo.id, todoUpdate)
        } catch (error) {
            console.error("An error has occurred while updating todo.", error);
        }
    }

    const handleCheckedUpdate = async (e) => {
        try {
            await updateTodo(todo.id, {
                'checked': e.target.checked
            })
        } catch (error) {
            console.error("An error has occured while updating todo.", error);
        }
    }

    return <div className="todo-item item">
        <TodoCheckBox
            checked={todo.checked}
            onChange={handleCheckedUpdate}
        />
        <TodoHeader
            checked={todo.checked}
            title={todo.title}
        />
        {
            todo.description &&
            <TodoDescription
                description={todo.description}
                checked={todo.checked}
            />
        }
        {
            todo.date &&
            <TodoDate
                value={todo.date}
                onChange={e => setTodoUpdate({ ...todoUpdate, date: e.target.value })}
                onBlur={handleUpdateTodo}
            />}
        <TodoRemoveButton
            handleOnClick={handleRemoveTodo}
        />
    </div>
}

function TodoCheckBox({ checked, onChange }) {
    return <div className="todo-item-checkbox">
        <input
            type="checkbox"
            className="checkbox"
            checked={checked}
            onChange={onChange}
        />
    </div>
}

function TodoHeader({ title, checked }) {
    return <h3 className={`todo-item-title ${checked ? 'checked' : ''}`}>{title}</h3>
}

function TodoDescription({ description, checked }) {
    return <p className={`todo-item-description ${checked ? 'checked' : ''}`}>{description}</p>
}

function TodoDate({ value, onChange, onBlur }) {
    return <div className="todo-item-date">
        <TodoDateLogo />
        <TodoDateInput value={value} onChange={onChange} onBlur={onBlur} />
    </div>
}

function TodoDateInput({ value, onChange, onBlur }) {
    const { isToday, isPast, isFuture } = checkDateTense(value);

    return <input
        type="date"
        className={`todo-item-date-input ${isToday ? "today" :
            isPast ? "past" :
                isFuture ? "future" : ""
            }`}
        value={value || ""}
        onChange={onChange}
        onBlur={onBlur}
    />;
}


function TodoRemoveButton({ handleOnClick }) {
    return <button className="todo-item-remove-btn" onClick={handleOnClick}>
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path d="M3 6h18" strokeWidth="2" />
            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" strokeWidth="2" />
            <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" strokeWidth="2" />
        </svg>
    </button>
}

function TodoDateLogo() {
    return <div className="todo-item-date-logo">📅</div>
}
