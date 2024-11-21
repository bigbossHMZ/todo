import { useState } from "react";

/**
 *
 * @param {object} props
 * @param {ValidationFn} [props.validate] - Value validation function.
 * @param {function} [props.onChange] - onChange function.
 * @param {function} [props.onBlur] - onBlur function.
 */
export default function useFieldLogic({
    validate,
    onChange,
    onBlur,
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
        onChange?.(e);
        if (touched && hasError)
            validateInput(e.target.value);
    }

    const handleBlur = (e) => {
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
