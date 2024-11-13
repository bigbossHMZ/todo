import React, { useState } from 'react';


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

export function Todo({ todo, onDateChange, onCheckedChange, handleRemoveBtn }) {
    return <div className="todo-item item">
        <TodoCheckBox
            checked={todo.checked}
            onChange={(e) => onCheckedChange(e.target.checked)}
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
                onChange={(e) => onDateChange(e.target.value)}
            />}
        <TodoRemoveButton
            handleOnClick={handleRemoveBtn}
        />
    </div>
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


function TodoCheckBox({ checked, onChange }) {
    return <div className="todo-item-checkbox">
        <input type="checkbox" className="checkbox" checked={checked} onChange={onChange} />
    </div>
}

function TodoHeader({ title, checked }) {
    return <h3 className={`todo-item-title ${checked ? 'checked' : ''}`}>{title}</h3>
}

function TodoDescription({ description, checked }) {
    return <p className={`todo-item-description ${checked ? 'checked' : ''}`}>{description}</p>
}



export function TodoForm({ handleCancelBtn, handleAddBtn }) {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [date, setDate] = useState("");

    const onAddClick = () => {
        if (!title)
            return;

        const new_todo = {
            title: title,
            description: description,
            date: date,
            checked: false
        };

        handleAddBtn(new_todo);
    }

    return <div className="todo-form">
        <TodoFormTitleInput value={title} onChange={(e) => setTitle(e.target.value)} />
        <TodoFormDescriptionInput value={description} onChange={(e) => setDescription(e.target.value)} />
        <div className="todo-form-footer">
            <TodoDate value={date} onChange={(e) => setDate(e.target.value || "")} />
            <div className="todo-form-buttons">
                <TodoFormCancelBtn handleOnClick={handleCancelBtn} />
                <TodoFormAddBtn handleOnClick={onAddClick} />
            </div>
        </div>
    </div>
}

function TodoDate({ value, onChange }) {
    return <div className="todo-item-date">
        <TodoDateLogo />
        <TodoDateInput value={value} onChange={onChange} />
    </div>
}

function TodoDateLogo() {
    return <div className="todo-item-date-logo">📅</div>
}

function TodoDateInput({ value, onChange }) {
    const { isToday, isPast, isFuture } = checkDateTense(value);

    return <input
        type="date"
        className={`todo-item-date-input ${isToday ? "today" :
                isPast ? "past" :
                    isFuture ? "future" : ""
            }`}
        value={value || ""}
        onChange={onChange}
    />;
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

function TodoFormCancelBtn({ handleOnClick }) {
    return <button className="todo-form-cancel-btn" onClick={handleOnClick}>cancel</button>
}

function TodoFormAddBtn({ handleOnClick }) {
    return <button className="todo-form-add-btn" onClick={handleOnClick}>Add</button>
}
