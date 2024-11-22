import { BaseInput, Button, INPUT_TYPES, TextArea, VARIANTS } from '@components/ui';
import React, { useState } from 'react';
import * as styles from './TodoForm.module.css';


const INIT_TODO_CREATE = {
    "title": "",
    "description": "",
    "date": ""
};

/**
 * Component
 *
 * Simple form for the creation of a new Todo Item.
 *
 * @param {Object} props
 * @param {function} props.handleReset - A function to handle cancel button.
 * @param {Object} props.handleCreate - A function for handling the creation of Todo. Async function
 * @returns
 */
export default function TodoForm({ handleReset, handleCreateAsync }) {
    const [todoCreate, setTodoCreate] = useState(INIT_TODO_CREATE)

    const handleResetBtn = () => {
        handleReset?.();
        setTodoCreate(INIT_TODO_CREATE);
    }

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!todoCreate.title)
            return;

        try {
            const formData = {
                ...todoCreate,
                date: new Date(todoCreate.date).toISOString()
            };
            await handleCreateAsync(formData);
        } catch (error) {
            console.error("An error has occurred while creating todo.", error);
        }

    }

    return <>
        <form onSubmit={handleSubmit}>
            <div className={styles.container}>
                <div className={styles.row}>
                    <BaseInput
                        value={todoCreate.title}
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
                            bgVariant={VARIANTS.SECONDARY}
                            txtVariant={VARIANTS.PRIMARY}
                        >
                            Cancel
                        </Button>
                        <Button
                            type='submit'
                            borderVariant={VARIANTS.SECONDARY}
                        >
                            Add
                        </Button>
                    </div>
                </div>
            </div>
        </form>
    </>
}
