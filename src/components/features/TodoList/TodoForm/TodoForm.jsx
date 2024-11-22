import { BaseInput, Button, INPUT_TYPES, SIZES, TextArea, VARIANTS } from '@components/ui';
import React, { useState } from 'react';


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
            <div className="form-container">
                <div className='row'>
                    <BaseInput
                        value={todoCreate.title}
                        onChange={(e) => setTodoCreate({
                            ...todoCreate, title: e.target.value
                        })}
                        placeholder='Title...'
                        borderVariant={VARIANTS.SECONDARY}
                    />
                </div>
                <div className='row'>
                    <TextArea
                        value={todoCreate.description}
                        onChange={(e) => setTodoCreate({
                            ...todoCreate, description: e.target.value
                        })}
                        placeholder='Description...'
                        borderVariant={VARIANTS.SECONDARY}
                    />
                </div>
                <div className='row'>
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
                    <div className="buttonsContainer">
                        <Button
                            type='reset'
                            onClick={handleResetBtn}
                            bgVariant={VARIANTS.PRIMARY}
                            size={SIZES.SMALL}
                        >
                            cancel
                        </Button>
                        <Button
                            type='submit'
                            bgVariant={VARIANTS.SECONDARY}
                            txtVariant={VARIANTS.PRIMARY}
                        >
                            Add
                        </Button>
                    </div>
                </div>
            </div>
        </form>
    </>
}
