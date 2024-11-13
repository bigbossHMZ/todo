import React, { useState } from 'react';
import { useTodoLists } from "../../hooks/useTodoLists";
import { ReactComponent as PlusIcon } from '../../../ressources/plus.svg';
import { Todo, TodoForm } from '../todo/Todo';

// continuer a integrer les differents endpoints
// ajouter les JSdocs et comprendre comment ça marche
// creer todo
// mettre a jour todo
// supprimer todo
// faire encore du refactoring pour simplifier
// faire le toggle dark mode light mode
// ameliorer le grid layout
// améliorer la taille des elements
// changer le style du bouton pour ajouter une nouvelle liste

export function TodoLists() {
    const { todoLists, loading, addTodoList, removeTodoList } = useTodoLists();
    const [isCreatingTodoList, setIsCreatingTodoList] = useState(false);

    if (loading) return <p>Loading...</p>

    return <>
        {
            todoLists.map((list) => (
                <div key={list.id} className="card">
                    <TodoList
                        todoList={list}
                        removeTodoList={removeTodoList}
                    />
                </div>
            ))
        }
        <div className="card">
            {
                isCreatingTodoList ?
                    <TodoListForm
                        addTodoList={addTodoList}
                        toggleIsCreating={() => setIsCreatingTodoList(false)}
                    /> :
                    <AddTodoListBtn
                        handleOnClick={() => setIsCreatingTodoList(true)}
                    />
            }
        </div>
    </>
};

function AddTodoListBtn({ handleOnClick }) {
    return <button onClick={handleOnClick} className="add-todo-list-btn">
        <PlusIcon />
    </button>
}

function TodoListForm({ addTodoList, toggleIsCreating }) {
    const [todoListCreate, setTodoListCreate] = useState({
        title: ""
    })

    const handleSubmit = (e) => {
        e.preventDefault();
        try {
            addTodoList(todoListCreate);
        } catch(error) {
            console.error("An error occurred while creating todo list", error);
        } finally {
            toggleIsCreating()
        }
    }

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                placeholder="Title..."
                value={todoListCreate.title}
                onChange={e => setTodoListCreate(
                    { ...todoListCreate, title: e.target.value }
                )}
            />
            <button type='submit'>Create {todoListCreate.title}</button>
            <button onClick={toggleIsCreating}>Cancel</button>
        </form>
    )
}


function TodoList({ todoList, removeTodoList }) {
    // const [todoItems, setTodoItems] = useState([]);

    // useEffect(() => {
    //     localStorage.setItem("todoItems", JSON.stringify(todoItems));
    // }, [todoItems]); // this effect will run each time todoItems state is modified.

    // const updateTodoDate = (index, newDate) => {
    //     const updatedTodos = [...todoItems];
    //     updatedTodos[index] = {...updatedTodos[index], date: newDate};

    //     setTodoItems(updatedTodos);
    // }

    const updateTodoChecked = (index, newCheckedValue) => {
        // const updatedTodos = [...todoItems];
        // updatedTodos[index] = {...updatedTodos[index], checked: newCheckedValue};

        // setTodoItems(updatedTodos);
        console.log("updateTodoChecked");
    }

    const addNewTodo = (new_todo) => {
        // setTodoItems([...todoItems, new_todo]);
        console.log("addNewTodo");
    }

    const removeTodo = (index) => {
        // const updatedTodos = [...todoItems];
        // updatedTodos.splice(index, 1);

        // setTodoItems(updatedTodos);
        console.log("removeTodo")
    }

    const handleRemoveTodoList = () => {
        try {
            removeTodoList(todoList.id)
        } catch(error) {
            console.error("An error occured while deleting todo list", error)
        }
    }

    return (
        <div className="todo">
            <TodoListHeader
                title={todoList.title}
                handleRemoveBtnClick={handleRemoveTodoList}
            />
            {todoList.todos.map((todo, index) => (
                <div key={todo.id} className="item-wrapper">
                    <Todo
                        onDateChange={(newDate) => updateTodoDate(index, newDate)}
                        onCheckedChange={(checked) => updateTodoChecked(index, checked)}
                        handleRemoveBtn={() => removeTodo(index)}
                        todo={todo} />
                </div>
            ))}
            <TodoListFooter addNewTodo={addNewTodo} />
        </div>
    );
};

function TodoListHeader({ title, handleRemoveBtnClick }) {
    return <div className="todo-header item">
        <h2>
            {title}
        </h2>
        <RemoveButton handleOnClick={handleRemoveBtnClick} />
    </div>
}

// refactor this component with TodoRemoveButton from Todo.jsx
function RemoveButton({ handleOnClick }) {
    return <button className="todo-item-remove-btn" onClick={handleOnClick}>
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path d="M3 6h18" strokeWidth="2" />
            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" strokeWidth="2" />
            <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" strokeWidth="2" />
        </svg>
    </button>
}

function TodoListFooter({ addNewTodo }) {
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
            <AddTodoBtn handle={handleAddNewTaskBtn} /> :
            <TodoForm handleCancelBtn={handleFormCancelBtn} handleAddBtn={handleFormAddBtn} />
        }
    </div>
}

function AddTodoBtn({ handle }) {
    return <div className="add-todo-item-btn-container">
        <button className="add-todo-item-btn" onClick={handle}>New task</button>
    </div>
}
