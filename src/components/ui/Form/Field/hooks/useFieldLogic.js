import { useState } from "react";

/**
 * @typedef {Object} FieldLogicHandler - An object containing field logic state for input/textarea.
 * @property {touched} - Boolean flag indicatif if the input has been touched (if the user has interacted once).
 * @property {hasError} - Boolean flag indicating if the input has a pending error.
 * @property {errorMessage} - Error message when hasError is `true`.
 * @property {handleChange} - `handleChange` for the field element, wraps the original `onChange` and adds validation logic.
 * @property {handleBlur} - `handleBlur` for the field element, wraps the original `onBlur`, adds validation logic and handle `touched` state.
 */

/**
 *
 * @param {object} props
 * @param {ValidationFn} [props.validate] - Value validation function.
 * @param {function} [props.onChange] - onChange function.
 * @param {function} [props.onBlur] - onBlur function.
 * @param {boolean} [props.disable=false] - disabled state of the field, to prevent triggering the change and blur events.
 * @returns {FieldLogicHandler}
 */
export default function useFieldLogic({
    validate,
    onChange,
    onBlur,
    disabled = false
}) {
    const [touched, setTouched] = useState(false);
    const [hasError, setHasError] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');

    const validateInput = (value) => {
        if (!validate) return;

        const result = validate(value);
        setHasError(!result.isValid);
        setErrorMessage(result.errorMessage || '');
    }

    const handleChange = (e) => {
        if (disabled) return;

        onChange?.(e);
        if (touched && hasError)
            validateInput(e.target.value);
    }

    const handleBlur = (e) => {
        if (disabled) return;

        setTouched(true);
        onBlur?.(e);
        if (e.target.value)
            validateInput(e.target.value);
    }

    return {
        touched,
        hasError,
        errorMessage,
        handleChange,
        handleBlur
    }
}
