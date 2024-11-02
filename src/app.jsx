import React, { useState, useEffect } from 'react';

// créer de la persistence avec le local storage.
// ajouter un bouton pour revenir en arrière ou avancer : timetravel undo redo
// créer un layout ou on peut ajouter plusieurs todo avec des titres différents
// ajouter un bouton pour supprimer un item
// ajouter un sort checked puis unchecked
// ajouter un filtre checked unchecked

// style
// styliser le hover sur un item
// ajouter un etat check pour l'item pour barrer le text
// mettre en couleur accent les todos avec la date du jour.
// research how to and manage the size of the component better, it relies too much on the size ho its children,
    // I should put some min width on the component and max width.



function Logo() {
    return <h1>Todo.</h1>
}

function DarkModeToggle() {
    return <button className="dark-mode-toggle">Dark</button>
}

function Header() {
    return <header>
        <Logo />
        <DarkModeToggle />
    </header>
}

function Main() {
    return <main>
        <Todo />
    </main>
}

function Body() {
    return <div className="body">
        <Header />
        <Main />
    </div>
};

function Todo() {
    const [todoItems, setTodoItems] = useState([]);

    useEffect(() => {
        const storedTodos = localStorage.getItem("todoItems");
        if (storedTodos) {
            setTodoItems(JSON.parse(storedTodos));
        }
    }, []); // here [] as dependencie for useEffect makes sure this effect will only run at first component render

    useEffect(() => {
        localStorage.setItem("todoItems", JSON.stringify(todoItems));
    }, [todoItems]); // this effect will run each time todoItems state is modified.

    const updateTodoDate = (index, newDate) => {
        const updatedTodos = [...todoItems];
        updatedTodos[index] = {...updatedTodos[index], date: newDate};

        setTodoItems(updatedTodos);
    }

    const addNewTodo = (new_todo) => {
        setTodoItems([...todoItems, new_todo]);
    }

    return (
        <div className="todo">
            <TodoHeader title="Everyday's." />
            {todoItems.map((todoItem, index) => (
                <div className="item-wrapper">
                    <TodoItem
                        onDateChange={(newDate) => updateTodoDate(index, newDate)}
                        todoItem={todoItem}
                        key={todoItem.title} />
                </div>
            ))}
            <TodoFooter addNewTodo={addNewTodo} />
        </div>
    );
}

function TodoHeader({ title }) {
    return <div className="todo-header item">
        <h2>
            {title}
        </h2>
    </div>
}

function TodoItem({ todoItem, onDateChange }) {
    return <div className="todo-item item">
        <TodoItemCheckBox checked={todoItem.checked} />
        <TodoItemHeader title={todoItem.title} />
        {todoItem.description && <TodoItemDescription description={todoItem.description} />}
        {todoItem.date && <TodoItemDate value={todoItem.date} onChange={(e) => onDateChange(e.target.value)} />}
    </div>
}

function TodoItemCheckBox({ checked, onChange }) {
    return <div className="todo-item-checkbox">
        <input type="checkbox" className="checkbox" value={checked} onChange={onChange}/>
    </div>
}

function TodoItemHeader({ title }) {
    return <h3 className="todo-item-title">{title}</h3>
}

function TodoItemDescription({ description }) {
    return <p className="todo-item-description">{description}</p>
}

function TodoItemDate({ value, onChange }) {
    return <div className="todo-item-date">
        <TodoItemDateLogo />
        <TodoItemDateInput value={value} onChange={onChange}/>
    </div>
}

function TodoItemDateLogo() {
    return <div className="todo-item-date-logo">📅</div>
}

function TodoItemDateInput({ value, onChange }) {
    return <input
        type="date"
        className="todo-item-date"
        value={value || ""}
        onChange={onChange}
    />;
}

function TodoFooter({ addNewTodo }) {
    const [isAddingTask, setIsAddingTask] = useState(false);

    const handleAddNewTaskBtn = () => {
        setIsAddingTask(true);
    }

    const handleFormCancelBtn = () => {
        setIsAddingTask(false);
    }

    const handleFormAddBtn = (e) => {
        addNewTodo(e);
        setIsAddingTask(false);
    }

    return <div className="todo-footer">
        {!isAddingTask ?
            <AddTodoItemBtn handle={handleAddNewTaskBtn} /> :
            <TodoForm handleCancelBtn={handleFormCancelBtn} handleAddBtn={handleFormAddBtn} />
        }
    </div>
}

function AddTodoItemBtn({ handle }) {
    return <div className="add-todo-item-btn-container">
        <button className="add-todo-item-btn" onClick={handle}>New task</button>
    </div>
}

function TodoForm({ handleCancelBtn, handleAddBtn }) {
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
            <TodoItemDate value={date} onChange={(e) => setDate(e.target.value || "")} />
            <div className="todo-form-buttons">
                <TodoFormCancelBtn handleOnClick={handleCancelBtn} />
                <TodoFormAddBtn handleOnClick={onAddClick} />
            </div>
        </div>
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

function TodoFormCancelBtn({ handleOnClick }) {
    return <button className="todo-form-cancel-btn" onClick={handleOnClick}>cancel</button>
}

function TodoFormAddBtn({ handleOnClick }) {
    return <button className="todo-form-add-btn" onClick={handleOnClick}>Add</button>
}




const TODO_ITEMS = [
    { title: "Ranger ma chambre", description: "Trier mes habits, Préparer mes tenues, passer un coup de balai, Ranger mon bureau, Dépoussiérer", date: "2024-10-30", checked: false },
    { title: "Faire les courses", description: "Acheter des légumes, du lait, du pain, des œufs, et des fruits", date: "2024-10-31", checked: false },
    { title: "Préparer le dîner", description: "", date: null, checked: false },
    { title: "Réviser pour l'examen", description: "Revoir les chapitres 1 à 3, faire les exercices de révision", date: "2024-11-01", checked: false },
    { title: "Appeler le médecin", description: "", date: null, checked: false },
];


export default function App() {
    return <Body />
}
