import { Button, SIZES, VARIANTS } from '@/components/ui';
import '@/types/types';
import React, { useState } from 'react';
import { Todo } from './Todo';
import { TodoForm } from './TodoForm';
import * as styles from './TodoList.module.css';

/**
    * React Component
    *
    * Renders a list of todo item.
    *
    * This component can be simplified by creating a list of element layout,
    * or a one column grid layout.
    *
    * @param {object} props
    * @param {TodoList} props.todoList - Object containing the todo list to render.
    * @param {function(number): Promise<TodoList>} props.deleteTodoList - Function handling deleting TodoList.
    * @param {function(number): Promise<Todo>} props.deleteTodo - Function handling deleting Todo.
    * @param {function(number, TodoUpdate): Promise<Todo>} props.updateTodo - Function handling updating Todo.
    * @param {function(TodoCreate): Promise<Todo>} props.createTodo - Function handling creating Todo.
    * @returns {JSX.Element}
 */
export default function TodoList({
    todoList,
    deleteTodoList,
    deleteTodo,
    updateTodo,
    createTodo
}) {
    const handleRemoveTodoList = () => {
        try {
            deleteTodoList(todoList.id)
        } catch (error) {
            console.error("An error occured while deleting todo list", error)
        }
    }

    return (
        <div className={styles.todoList}>
            <TodoListHeader
                title={todoList.title}
                handleRemoveBtn={handleRemoveTodoList}
            />
            {todoList.todos.map((todo, index) => (
                <div
                    key={todo.id}
                    className={styles.itemWrapper}
                >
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

function TodoListHeader({ title, handleRemoveBtn }) {
    return <div className={[styles.header, styles.item].join(' ')}>
        <h2>
            {title}
        </h2>
        <Button
            className={styles.removeBtn}
            onClick={handleRemoveBtn}
        >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M3 6h18" strokeWidth="2" />
                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" strokeWidth="2" />
                <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" strokeWidth="2" />
            </svg>
        </Button>
    </div>
}

function TodoListFooter({ createTodo, todoListId }) {
    const [isAddingTask, setIsAddingTask] = useState(false);

    const handleNewTodoBtn = () => {
        setIsAddingTask(true);
    }

    const handleFormCancelBtn = () => {
        setIsAddingTask(false);
    }

    return <div className={styles.footer}>
        {!isAddingTask ?
            <div className={styles.btnContainer}>
                <Button
                    bgVariant={VARIANTS.TERTIARY}
                    txtVariant={VARIANTS.PRIMARY}
                    size={SIZES.MEDIUM}
                    onClick={handleNewTodoBtn}
                >
                    New Todo
                </Button>
            </div>
            :
            <TodoForm
                handleReset={handleFormCancelBtn}
                createTodo={createTodo}
                todoListId={todoListId}
            />
        }
    </div>
}
