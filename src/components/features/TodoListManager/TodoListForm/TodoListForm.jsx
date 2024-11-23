import { BaseInput, Button, VARIANTS } from '@/components/ui';
import '@/types/types';
import React, { useState } from 'react';
import * as styles from './TodoListForm.module.css';

const INIT_TODO_CREATE = {
    title: ""
};

/**
    * React Component.
    *
    * Renders a form to create a new todo list. Accepts user input and submits to add the todo list.
    *
    * @param {object} props
    * @param {function(TodoListCreate): Promise<TodoList>} props.createTodoList - Function to add new todo list. Provided by `useTodoList` hook.
    * @param {function} props.toggleIsCreating - Function to toggle the creation state.
    *
    * @returns {JSX.Element}
*/
export default function TodoListForm({ createTodoList, handleCancel }) {
    const [todoListCreate, setTodoListCreate] = useState(INIT_TODO_CREATE);

    const handleReset = () => {
        handleCancel?.();
        setTodoListCreate(INIT_TODO_CREATE);
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await createTodoList(todoListCreate);
        } catch (error) {
            console.error("An error occurred while creating todo list", error);
        } finally {
            handleCancel?.();
        }
    }

    return <form onSubmit={handleSubmit}>
        <div className={styles.container}>
            <BaseInput
                placeholder='Title...'
                borderVariant={VARIANTS.SECONDARY}
                value={todoListCreate.title}
                onChange={e => setTodoListCreate(
                    { ...todoListCreate, title: e.target.value }
                )}
            />
            <Button
                onClick={handleReset}
                borderVariant={VARIANTS.SECONDARY}
            >
                Cancel
            </Button>
            <Button
                type='submit'
                bgVariant={VARIANTS.TERTIARY}
                txtVariant={VARIANTS.PRIMARY}
            >
                Create
            </Button>
        </div>
    </form >

}
