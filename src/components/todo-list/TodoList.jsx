import React, { useState } from 'react';
import { useTodoLists } from "../../hooks/useTodoLists";
import { ReactComponent as PlusIcon } from '../../../ressources/plus.svg';
import { Todo, TodoForm } from '../todo/Todo';
import '../../types/types';

// ajouter des JSdocs et comprendre comment ça marche ____ OK
// creer todo ____ OK
// continuer a integrer les differents endpoints ___ OK
// supprimer todo ___ OK
// mettre a jour todo ___ EN COURS
    // Gérer le cas de la date, il faut qu'il y ait la timezone.
// faire encore du refactoring pour simplifier ___ EN COURS
    // supprimer les component inutiles, pas besoin d'etre trop atomique, ca devient moin claire
    // mettre les components en commun dans un autre fichier.
// Continuer de documents les différents fonction et components ____ EN COURS
// Générer une DOC JSDOC
// faire le toggle dark mode light mode
// ameliorer le grid layout
// améliorer la taille des elements
// changer le style du bouton pour ajouter une nouvelle liste

/**
    * React Component
    *
    * Renders the list of todo lists and provide functionality to add and remove lists.
    * Displys a loading state while date is being fetched.
    *
    * @returns {JSX.Element} The rendered JSX of the TodoLists component.
*/
export function TodoLists() {
    const {
        todoLists,
        loading,
        createTodoList,
        deleteTodoList,
        deleteTodo,
        updateTodo,
        createTodo
    } = useTodoLists();

    const [isCreatingTodoList, setIsCreatingTodoList] = useState(false);

    if (loading) return <p>Loading...</p>

    return <>
        {
            todoLists.map((list) => (
                <div key={list.id} className="card">
                    <TodoList
                        todoList={list}
                        deleteTodoList={deleteTodoList}
                        deleteTodo={deleteTodo}
                        updateTodo={updateTodo}
                        createTodo={createTodo}
                    />
                </div>
            ))
        }
        <div className="card">
            {
                isCreatingTodoList ?
                    <TodoListForm
                        createTodoList={createTodoList}
                        toggleIsCreating={() => setIsCreatingTodoList(false)}
                    /> :
                    <AddTodoListBtn
                        handleOnClick={() => setIsCreatingTodoList(true)}
                    />
            }
        </div>
    </>
};

/**
    * React Component
    *
    * Button component to trigger the addition of a new todo list.
    *
    * Renders a button with a plus icon that, when clicked, invokes the provided `handleOnClick` function.
    *
    * @param {object} props
    * @param {Function} props.handleOnClick - Callback function to handle the button click even.
    * @returns @returns {JSX.Element}
*/
function AddTodoListBtn({ handleOnClick }) {
    return <button onClick={handleOnClick} className="add-todo-list-btn">
        <PlusIcon />
    </button>
}


/**
    * React Component.
    *
    * Form to create a new todo list. Accepts user input and submits to add the todo list.
    *
    * @param {object} props
    * @param {function(TodoListCreate): Promise<TodoList>} props.createTodoList - Function to add new todo list. Provided by `useTodoList` hook.
    * @param {function} props.toggleIsCreating - Function to toggle the creation state.
    *
    * @returns {JSX.Element}
*/
function TodoListForm({ createTodoList, toggleIsCreating }) {
    const [todoListCreate, setTodoListCreate] = useState({
        title: ""
    })

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await createTodoList(todoListCreate);
        } catch(error) {
            console.error("An error occurred while creating todo list", error);
        } finally {
            toggleIsCreating();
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


/**
    * React Component
    *
    * A todo lists with all it's todo item.
    *
    * Renders a todo list, with delete button, all the children todos and a footer to add an item.
    *
    * @param {object} props
    * @param {TodoList} props.todoList - Object containing the todo list to render
    * @param {function(number): Promise<TodoList>} - Function to delete a todo list by it's ID. Provided by `useTodoLists` hook.
    *
    * @returns {JSX.Element}
 */
function TodoList({ todoList, deleteTodoList, deleteTodo, updateTodo, createTodo }) {
    const handleRemoveTodoList = () => {
        try {
            deleteTodoList(todoList.id)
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
                        deleteTodo={deleteTodo}
                        updateTodo={updateTodo}
                        todo={todo} />
                </div>
            ))}
            <TodoListFooter createTodo={createTodo} todoListId={todoList.id} />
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

function TodoListFooter({ createTodo, todoListId }) {
    const [isAddingTask, setIsAddingTask] = useState(false);

    const handleAddNewTaskBtn = () => {
        setIsAddingTask(true);
    }

    const handleFormCancelBtn = () => {
        setIsAddingTask(false);
    }

    const handleTodoCreation = async (todoCreate) => {
        try {
            await createTodo({...todoCreate, todoListId: todoListId});
            setIsAddingTask(false);
        } catch(error) {
            console.error("An error has occured while creating todo.", error);
        }

    }

    return <div className="todo-footer">
        {!isAddingTask ?
            <AddTodoBtn handle={handleAddNewTaskBtn} /> :
            <TodoForm
                handleCancelBtn={handleFormCancelBtn}
                handleTodoCreation={handleTodoCreation}
            />
        }
    </div>
}

function AddTodoBtn({ handle }) {
    return <div className="add-todo-item-btn-container">
        <button className="add-todo-item-btn" onClick={handle}>New task</button>
    </div>
}
