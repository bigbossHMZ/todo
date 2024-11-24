import { BaseInput, Button, Checkbox, SIZES } from '@/components/ui';
import '@/types/types';
import React, { useState } from 'react';
import * as styles from './Todo.module.css';

/**
 * @param {string | number | Date} inputDate
 */
function checkDateTense(inputDate) {
    const today = new Date();
    const date = new Date(inputDate);

    const todayString = today.toISOString().split('T')[0];

    today.setHours(0, 0, 0, 0);
    date.setHours(0, 0, 0, 0);

    return {
        isToday: inputDate === todayString,
        isPast: date < today,
        isFuture: date > today
    }
}

/**
    * React component
    *
    * A todo item.
    *
    * Renders a todo item, with it's information and update/delete action.
    *
    * @param {object} props
    * @param {Todo} props.todo - Object containing todo to render.
    * @param {function(number): Promise<Todo>} props.deleteTodo - function to delete a todo by its ID.
    * @param {function(number, TodoUpdate): Promise<Todo>} props.updateTodo - function to update a todo by its ID and updated data.
    * @returns
 */
export default function Todo({ todo, deleteTodo, updateTodo }) {
    const [todoUpdate, setTodoUpdate] = useState({
        "date": null,
        "title": null,
        "description": null
    });

    const { isToday, isPast, isFuture } = checkDateTense(todo.date);

    const handleRemoveTodo = () => {
        try {
            deleteTodo(todo.id);
        } catch (error) {
            console.error("An error has occurred while deleting todo.", error)
        }
    }

    // should handle description and title in the future too.
    const handleUpdateTodo = async () => {
        try {
            await updateTodo(todo.id, todoUpdate)
        } catch (error) {
            console.error("An error has occurred while updating todo.", error);
        }
    }

    const handleCheckedUpdate = async (e) => {
        try {
            await updateTodo(todo.id, {
                'checked': e.target.checked
            })
        } catch (error) {
            console.error("An error has occured while updating todo.", error);
        }
    }

    return <div
        className={styles.item}
    >
        <Checkbox
            className={styles.checkbox}
            checked={todo.checked}
            onChange={handleCheckedUpdate}
            round={true}
            size={SIZES.LARGE}
        />
        <h3
            className={
                `${styles.title} ${todo.checked ? styles.checked : ''}`
            }>{todo.title}</h3>
        {
            todo.description &&
            <p
                className={
                    `${styles.description} ${todo.checked
                        ? styles.checked
                        : ''}`
                }>{todo.description}</p>
        }
        {
            todo.date &&
            <BaseInput
                type="datetime-local"
                className={
                    `${styles.date} ${isToday ? styles.today :
                        isPast ? styles.past :
                            isFuture ? styles.future : ""
                    }`
                }
                value={todo.date.split('Z')[0] || ""}
                onChange={
                    e => setTodoUpdate({
                        ...todoUpdate, date: e.target.value
                    })}
                onBlur={handleUpdateTodo}
                disabled={true}
                size={SIZES.SMALL}
            />
        }
        <div className={styles.filler}></div>
        <Button
            className={styles.removeBtn}

            onClick={handleRemoveTodo}
        >
            <svg
                xmlns="http://www.w3.org/2000/svg"
                width="1.5rem"
                height="1.5rem"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor">
                <path
                    d="M3 6h18"
                    strokeWidth="2"
                />
                <path
                    d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"
                    strokeWidth="2"
                />
                <path
                    d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"
                    strokeWidth="2"
                />
            </svg>
        </Button>
    </div>
}
