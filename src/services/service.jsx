const BASE_URL = 'http://127.0.0.1:8000';

// snake_case to pascalCase
// pascalCase to snake_case

/**
* Fetches all todo lists from the backend.
* @returns {Promise<TodoList[]>} An array of todo lists.
*/
export const getTodoLists = async () => {
    const response = await fetch(`${BASE_URL}/todo-lists/`);
    return response.json();
}

/**
* Create a new todo list.
* @param {TodoListCreate} todoListCreate - todo list data for creation.
* @returns {Promise<TodoList>} The created todo list.
*/
export const createTodoList = async (todoListCreate) => {
    const response = await fetch(`${BASE_URL}/todo-lists/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(todoListCreate),
    });
    return response.json();
}

/**
* Deletes todo list and all it's children
* @param {int} todoListId - id of deleting todo list
* @returns {Promise<TodoList>} - deleted todo-list
*/
export const deleteTodoList = async (todoListId) => {
    const response = await fetch(`${BASE_URL}/todo-lists/${todoListId}`, {
        method: 'DELETE'
    });
    return response.json();
}
