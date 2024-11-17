import "@/types/types";

const BASE_URL = "http://127.0.0.1:8000";

// snake_case to pascalCase
// pascalCase to snake_case

/**
    * Removes all attributed with empty strings, null or undefined value.
    *
    *
    * @param {object} obj - Object to be cleaned.
    * @returns
*/
function cleanObject(obj) {
    return Object.fromEntries(
        Object.entries(obj).filter(([_, value]) => {
            return value !== "" && value !== null && value !== undefined;
        })
    );
}

/**
    * Function
    *
    * Utility function to convert camelCase keys to snake_case
    *
    * @param {obj} obj Object whose attribute names are to be converted to snake_case.
    * @returns
*/
const toSnakeCase = (obj) => {
    if (Array.isArray(obj)) {
        return obj.map((item) => toSnakeCase(item));
    } else if (obj !== null && obj.constructor === Object) {
        return Object.keys(obj).reduce((acc, key) => {
            const snakeKey = key.replace(
                /([A-Z])/g,
                (match) => `_${match.toLowerCase()}`
            );
            acc[snakeKey] = toSnakeCase(obj[key]);
            return acc;
        }, {});
    }
    return obj;
};

/**
    * Function
    *
    * Utility function to convert snake_case keys to camelCase.
    *
    * @param {obj} obj Object whose attribute names are to be converted to camelCase.
    * @returns
*/
const toCamelCase = (obj) => {
    if (Array.isArray(obj)) {
        return obj.map((item) => toCamelCase(item));
    } else if (obj !== null && obj.constructor === Object) {
        return Object.keys(obj).reduce((acc, key) => {
            const camelKey = key.replace(/_([a-z])/g, (match, letter) =>
                letter.toUpperCase()
            );
            acc[camelKey] = toCamelCase(obj[key]);
            return acc;
        }, {});
    }
    return obj;
};

const todoListService = {
    /**
        * Function
        *
        * Fetches all todo lists from the database.
        *
        * @returns {Promise<TodoList[]>} A promise that resolves to the array of todo lists objects.
    */
    getTodoLists: async () => {
        const response = await fetch(`${BASE_URL}/todo-lists/`);
        const data = await response.json()
        return toCamelCase(data);
    },

    /**
        * Function
        *
        * Creates an empty todo list in the database.
        *
        * @param {TodoListCreate} todoListCreate - Todo list object to be created.
        *
        * @returns {Promise<TodoList>} A promise that resolves to the created todo list object.
    */
    createTodoList: async (todoListCreate) => {
        const response = await fetch(`${BASE_URL}/todo-lists/`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(toSnakeCase(todoListCreate)),
        });
        const data = await response.json()
        return toCamelCase(data);
    },

    /**
        * Function
        *
        * Deletes todo list and all its associated todos from the database.
        *
        * **Warning**: Deleting a todo list will result in losing all its associated todos.
        *
        * @param {number} todoListId - The ID of todo list to be deleted.
        *
        * @returns {Promise<TodoList>} A promise that resolves to the deleted todo list object.
    */
    deleteTodoList: async (todoListId) => {
        const response = await fetch(`${BASE_URL}/todo-lists/${todoListId}`, {
            method: "DELETE",
        });
        const data = await response.json()
        return toCamelCase(data);
    },

    /**
        * Function
        *
        * Creates a new todo item in the database.
        *
        * @param {TodoCreate} todoCreate - Todo object to be created.
        *
        * @returns {Promise<Todo>} A promise that resolves to the created todo object.
        *
    */
    createTodo: async (todoCreate) => {
        console.log(todoCreate);
        const response = await fetch(`${BASE_URL}/todos/`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(toSnakeCase(cleanObject(todoCreate))),
        });
        const data = await response.json()
        return toCamelCase(data);
    },

    /**
        * Function
        *
        * Updates todo in the database according the data defined in `todoUpdate`.
        *
        * @param {number} todo_id - the ID of todo to be updated.
        * @param {TodoUpdate} todoUpdate - An object containing the data to update.
        *
        * @returns {Promise<Todo>} A promise that resolves to the updated todo object.
        *
    */
    updateTodo: async (todo_id, todoUpdate) => {
        const response = await fetch(`${BASE_URL}/todos/${todo_id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(toSnakeCase(cleanObject(todoUpdate))),
        });
        const data = await response.json()
        return toCamelCase(data);
    },

    /**
        * Function
        *
        * **Deletes** the todo from the database.
        *
        * @param {number} todoId - The ID of the todo to be deleted.
        *
        * @returns {Promise<Todo>} A promise that resolves to the deleted todo object.
    */
    deleteTodo: async (todoId) => {
        const response = await fetch(`${BASE_URL}/todos/${todoId}`, {
            method: "DELETE",
        });
        const data = await response.json()
        return toCamelCase(data);
    },
};

export default todoListService;
