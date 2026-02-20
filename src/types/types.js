// ============== features ===================
/**
    * @typedef {Object} TodoList - TodoList Object as returned by backend's 'TodoListResponse'.
    * @property {number} id
    * @property {string} title
    * @property {Todo[]} todos - Array of Todo children.
    * @property {Date} dateCreated - Backend property name is 'date_created'.
    * @property {Date} dateModified - Backend property name is 'date_created'.
*/

/**
    * @typedef {Object} TodoListCreate - TodoList object matching backend creation object.
    * @property {string} title
*/

/**
    * @typedef {Object} TodoListUpdate - TodoList object matching backend update object.
    * @property {string} title
*/

/**
    * @typedef {Object} Todo - Todo Object as returned by backend.
    * @property {number} id - Unique database id of todo object.
    * @property {string} title
    * @property {string} description
    * @property {Date} date - Contains timezone information.
    * @property {boolean} checked - A flag indicating the status of todo.
    * @property {number} todoListId - 'id' of parent 'TodoList'. Backend property name is 'todo_list_id'.
    * @property {Date} dateCreated - Backend property name is 'date_created'. Contains timezone information.
    * @property {Date} dateModified - Backend property name is 'date_modified'. Contains timezone information.
*/

/**
    * @typedef {Object} TodoCreate - Todo Object matching backend creation object.
    * @property {string} title
    * @property {number} todoListId - 'id' of parent 'TodoList'. Backend property name is 'todo_list_id'.
    * @property {string} [description]
    * @property {Date} [date] - Must contain timezone information.
*/

/**
    * @typedef {Object} TodoUpdate - Todo Object matching backend creation object.
    * @property {number} [todoListId] 'id' of parent 'TodoList'. Backend property name is 'todo_list_id'.
    * @property {string} [title]
    * @property {string} [description]
    * @property {Date} [date] - Must contain timezone information.
    * @property {boolean} [checked]
*/

// ============= ui ================
/**
 * @typedef {'primary' | 'secondary' | 'tertiary' | 'accent'} Variant
 */

/**
 * @typedef {'small' | 'medium' | 'large'} Size
 */

/**
 * @typedef {'text' | | 'date' | 'checkbox' | 'datetime-local'} InputType
 */


// FIELD
/**
 * @typedef {Object} ValidationResult - Validation result as expected by field logic hook
 * @property {boolean} isValid
 * @property {string} [errorMessage]
 * @property {string} [warningMessage]
 */

/**
 * @callback ValidationFn - callback function for error validation.
 * @param {any} value
 * @returns {ValidationResult}
 */
