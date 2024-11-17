import { Todo, TodoForm } from '@/components/features/Todo';
import '@/types/types';
import React, { useState } from 'react';

/**
    * React Component
    *
    * A todo lists with all it's todo item.
    *
    * Renders a todo list, with delete button, all the children todos and a footer to add an item.
    *
    * @param {object} props
    * @param {TodoList} props.todoList - Object containing the todo list to render
    * @param {function(number): Promise<TodoList>} props.deleteTodoList - Function handling deleting TodoList.
    * @param {function(number): Promise<Todo>} props.deleteTodo - Function handling deleting Todo.
    * @param {function(number, TodoUpdate): Promise<Todo>} props.updateTodo - Function handling updating Todo.
    * @param {function(TodoCreate): Promise<Todo>} props.createTodo - Function handling creating Todo.
    * @returns {JSX.Element}
 */
export default function TodoList({ todoList, deleteTodoList, deleteTodo, updateTodo, createTodo }) {
    const handleRemoveTodoList = () => {
        try {
            deleteTodoList(todoList.id)
        } catch (error) {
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
                        todo={todo}
                        deleteTodo={deleteTodo}
                        updateTodo={updateTodo}
                    />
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
            await createTodo({ ...todoCreate, todoListId: todoListId });
            setIsAddingTask(false);
        } catch (error) {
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
