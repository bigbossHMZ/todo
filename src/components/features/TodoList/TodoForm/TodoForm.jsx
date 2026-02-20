import { BaseInput, Button, INPUT_TYPES, TextArea, VARIANTS } from '@components/ui';
import React, { useState } from 'react';
import styles from './TodoForm.module.css';


const INIT_TODO_CREATE = {
    "title": "",
    "description": "",
    "date": ""
};

/**
 * Component
 *
 * Renders a form for the creation of a new Todo.
 *
 * @param {Object} props
 * @param {function} props.handleReset - A function to handle cancel button.
 * @param {function} props.createTodo - A function for handling the creation of Todo. Async function.
 * @param {number} props.todoListId - ID of parent TodoList.
 * @returns
 */
export default function TodoForm({ handleReset, createTodo, todoListId }) {
    const [todoCreate, setTodoCreate] = useState(INIT_TODO_CREATE)

    const handleResetBtn = () => {
        handleReset?.();
        setTodoCreate(INIT_TODO_CREATE);
    }

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!createTodo)
            return;

        if (!todoListId)
            return;

        if (!todoCreate.title)
            return;

        try {
            const formData = {
                ...todoCreate,
                todoListId: todoListId,
                date: todoCreate.date ? new Date(todoCreate.date).toISOString() : undefined
            };
            await createTodo(formData);
        } catch (error) {
            console.error("An error has occurred while creating todo.", error);
        } finally {
            handleResetBtn();
        }

    }

    return <>
        <form onSubmit={handleSubmit}>
            <div className={styles.container}>
                <div className={styles.row}>
                    <BaseInput
                        value={todoCreate.title}
                        bgVariant={VARIANTS.SECONDARY}
                        onChange={(e) => setTodoCreate({
                            ...todoCreate, title: e.target.value
                        })}
                        placeholder='Title...'
                        borderVariant={VARIANTS.SECONDARY}
                    />
                </div>
                <div className={styles.row}>
                    <TextArea
                        value={todoCreate.description}
                        onChange={(e) => setTodoCreate({
                            ...todoCreate, description: e.target.value
                        })}
                        placeholder='Description...'
                        borderVariant={VARIANTS.SECONDARY}
                    />
                </div>
                <div className={styles.row}>
                    <BaseInput
                        type={INPUT_TYPES.DATETIME_LOCAL}
                        value={todoCreate.date}
                        onChange={(e) =>
                            setTodoCreate({
                                ...todoCreate, date: e.target.value
                            })
                        }
                        borderVariant={VARIANTS.SECONDARY}
                    />
                    <div className={styles.buttonsContainer}>
                        <Button
                            type='reset'
                            onClick={handleResetBtn}
                            bgVariant={VARIANTS.PRIMARY}
                            txtVariant={VARIANTS.SECONDARY}
                            borderVariant={VARIANTS.SECONDARY}
                        >
                            Cancel
                        </Button>
                        <Button
                            type='submit'
                            txtVariant={VARIANTS.PRIMARY}
                            bgVariant={VARIANTS.TERTIARY}
                        >
                            Add
                        </Button>
                    </div>
                </div>
            </div>
        </form>
    </>
}
