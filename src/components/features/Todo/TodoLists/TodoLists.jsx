import { PlusIcon } from '@/assets';
import { TodoList, TodoListForm } from '@/components/features/Todo';
import { useTodoLists } from "@/hooks";
import '@/types/types';
import React, { useState } from 'react';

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
    * @returns {JSX.Element} The rendered JSX of the TodoLists compon¸˛ent.
*/
export default function TodoLists() {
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
    * @param {function} props.handleOnClick - Callback function to handle the button click even.
    * @returns {JSX.Element}
*/
function AddTodoListBtn({ handleOnClick }) {
    return <button onClick={handleOnClick} className="add-todo-list-btn">
        <PlusIcon />
    </button>
}
