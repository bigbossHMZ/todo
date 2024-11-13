import { useState, useEffect } from 'react';
import { getTodoLists, createTodoList, deleteTodoList } from '../services/service'


/**
* Custom hook to fetch and manage todo lists.
* @returns {Object} Todo Lists, loading state and addTodoFunction
*/
export const useTodoLists = () => {
    const [todoLists, setTodoLists] = useState([]);
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchTodoLists = async () => {
            setLoading(true);
            try {
                const data = await getTodoLists();
                setTodoLists(data);
            } catch (error) {
                console.error("Failed to fetch todo lists:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchTodoLists();
    }, []);

    const addTodoList = async (todoListCreate) => {
        const newTodoList = await createTodoList(todoListCreate);
        setTodoLists([...todoLists, newTodoList])
    }

    const removeTodoList = async (todoListId) => {
        const deletedTodoList = await deleteTodoList(todoListId);
        setTodoLists(prevTodoLists =>
            prevTodoLists.filter(todoList => todoList.id !== deletedTodoList.id)
        );
    }

    // Here I should handle the rest of interaction with TodoLists
    // including Todos, since they are a child of TodoLists.

    return {
        todoLists,
        loading,
        addTodoList,
        removeTodoList
    }
}
