import '@/types/types';
import React, { useState } from 'react';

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
export default function TodoListForm({ createTodoList, toggleIsCreating }) {
    const [todoListCreate, setTodoListCreate] = useState({
        title: ""
    })

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await createTodoList(todoListCreate);
        } catch (error) {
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
