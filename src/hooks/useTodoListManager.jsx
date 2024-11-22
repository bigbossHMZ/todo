import { todoListService } from '@/services';
import { useEffect, useState } from 'react';
import '../types/types';

/**
    * Custom hook to manage the lifecycle of todo lists.
    *
    * Provide methods for CRUD operations while maintaining state of todo lists.
    *
    * @typedef {Object} TodoListManager
    * @property {TodoList[]} todoLists - An array representing the current list of todo lists.
    * @property {boolean} loading - A flag indicating wether the todo lists are being loaded.
    * @property {function(TodoListCreate): Promise<TodoList>} createTodoList - A function to add a new todo list.
    * @property {function(number): Promise<TodoList>} deleteTodoList - A function to remove a todo list by its ID.
    * @property {function(TodoCreate): Promise<Todo>} createTodo - A function to add a new todo.
    * @property {function(number, TodoUpdate): Promise<Todo>} updateTodo - A function update an existing todo.
    * @property {function(number): Promise<Todo>} deleteTodo - A function to remove a todo by its ID.
    * @returns {TodoListManager} An object representing the state of todo lists, loading states and functions for CRUD Operations.
*/
const useTodoListManager = () => {
    const [todoLists, setTodoLists] = useState([]);
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchTodoLists = async () => {
            setLoading(true);
            try {
                const data = await todoListService.getTodoLists();
                setTodoLists(data);
            } catch (error) {
                console.error("Failed to fetch todo lists:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchTodoLists();
    }, []);

    const createTodoList = async (todoListCreate) => {
        const newTodoList = await todoListService.createTodoList(todoListCreate);
        setTodoLists(prevTodoLists => [...prevTodoLists, newTodoList])
        return newTodoList;
    }

    const deleteTodoList = async (todoListId) => {
        const deletedTodoList = await todoListService.deleteTodoList(todoListId);
        setTodoLists(prevTodoLists =>
            prevTodoLists.filter(todoList => todoList.id !== deletedTodoList.id)
        );
        return deletedTodoList;
    }

    const createTodo = async (todoCreate) => {
        const newTodo = await todoListService.createTodo(todoCreate);
        console.log("after camelCase", newTodo);

        // Immutably add the new todo to the todo list with id newtodo.todoListId.
        setTodoLists(prevTodoLists => {
            const updated = prevTodoLists.map(todoList =>
                todoList.id == newTodo.todoListId
                    ? { ...todoList, todos: [...todoList.todos, newTodo] }
                    : todoList
            );
            // console.log("Updated todoLists:", updated);
            return updated;
        });
        return newTodo;
    }

    const updateTodo = async (todoId, todoUpdate) => {
        const updatedTodo = await todoListService.updateTodo(todoId, todoUpdate);
        // update todo with id todoId within todo list with id updatedTodo.todoListId in todoLists
        setTodoLists(prevTodoLists => prevTodoLists.map(todoList =>
            todoList.id == updatedTodo.todoListId
                ? {
                    ...todoList, todos:
                        todoList.todos.map(todo =>
                            todo.id == todoId
                                ? updatedTodo
                                : todo
                        )
                }
                : todoList
        ));
        return updatedTodo;
    }

    const deleteTodo = async (todoId) => {
        const deletedTodo = await todoListService.deleteTodo(todoId);
        //remove todo with id todoId in todo list with id deletedTodo.todoListId
        setTodoLists(prevTodoLists => prevTodoLists.map(todoList =>
            todoList.id == deletedTodo.todoListId
                ? {
                    ...todoList, todos:
                        todoList.todos.filter(todo => todo.id !== todoId)
                }
                : todoList
        ));
        return deletedTodo;
    }

    // Here I should handle the rest of interaction with TodoLists
    // including Todos, since they are a child of TodoLists.

    return {
        todoLists,
        loading,
        createTodoList,
        deleteTodoList,
        createTodo,
        updateTodo,
        deleteTodo
    }
}

export default useTodoListManager;
