import { PlusIcon } from '@/assets';
import { Button, SIZES, VARIANTS } from '@/components/ui';
import { useTodoListManager } from '@/hooks';
import '@/types/types';
import React, { useState } from 'react';
import { TodoList } from '../TodoList';
import { TodoListForm } from './TodoListForm';
import * as styles from './TodoListManager.module.css';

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
    * Renders TodoLists in layout and handle creation of new TodoLists
    * Displays a loading state while date is being fetched.
    *
    * Uses usTodoListManagerHook, which handle all CRUD operations of Todo and TodoList
    * Might refactor this bit by splitting hook todos, todolists.
    *
    * TODO: dragging Todos between todoLists
    * TODO: removing Todo by dragging to bin.
    *
    * @returns {JSX.Element} The rendered JSX of the TodoLists compon¸˛ent.
*/
export default function TodoListManager() {
    const {
        todoLists,
        loading,
        createTodoList,
        deleteTodoList,
        deleteTodo,
        updateTodo,
        createTodo
    } = useTodoListManager();

    const [isCreatingTodoList, setIsCreatingTodoList] = useState(false);

    if (loading) return <p>Loading...</p>

    return <>
        {
            todoLists.map((list) => (
                <div key={list.id} className={styles.card}>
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
        <div className={styles.card}>
            {
                isCreatingTodoList ?
                    <TodoListForm
                        createTodoList={createTodoList}
                        handleCancel={() => setIsCreatingTodoList(false)}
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
    * @param {function} props.handleOnClick - Callback function to handle the button click even.
    * @returns {JSX.Element}
*/
function AddTodoListBtn({ handleOnClick }) {
    return <Button
        className={styles.button}
        onClick={handleOnClick}
        txtVariant={VARIANTS.TERTIARY}
        fill={true}
        size={SIZES.MEDIUM}
    >
        <div className={styles.iconContainer}>
            <PlusIcon />
        </div>
    </Button>
}
