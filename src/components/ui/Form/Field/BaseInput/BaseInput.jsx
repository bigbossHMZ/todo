import { SIZES, VARIANTS } from "@/components/ui/constants";
import { INPUT_TYPES } from "@/components/ui/Form";
import { bg, border, classExists, txt } from "@/components/ui/utils";
import '@/types/types.js';
import React from "react";
import uiStyles from '../../../styles/ui.module.css';
import useFieldLogic from "../hooks/useFieldLogic";
import fieldStyles from '../styles/field.module.css';
import styles from './BaseInput.module.css';

/**
 * Component
 *
 * Base input component.
 *
 * @param {Object} props
 * @param {InputType} [props.type='text'] - Input type.
 * @param {any} [props.value] - Value state of input.
 * @param {boolean} [props.checked] - Checked state of input (for checkbox).
 * @param {string} [props.name] - Input name attribute.
 * @param {string} [props.placeholder] - Input name attribute.
 * @param {number} [props.min] - Min value, used for some input types.
 * @param {number} [props.min] - Max value, used for some input types.
 * @param {Size} [props.size='medium'] - Size of input.
 * @param {Variant} [props.bgVariant='primary'] - Background color variant of input.
 * @param {Variant} [props.txtVariant='primary'] - Text color variant of input.
 * @param {Variant} [props.borderVariant] - Border color variant of input.
 * @param {boolean} [props.disabled=false] - Disabled state.
 * @param {boolean} [props.required=false] - Required state.
 * @param {string} [props.className] - Any additional css classes.
 * @param {ValidationFn} [props.validate] - A function to validation input.
 * @param {function} [props.onChange] - A function to validation input.
 * @param {function} [props.onBlur] - A function to validation input.
 * @returns {JSX.Element}
 */
export default function BaseInput({
    type = INPUT_TYPES.TEXT,
    value,
    checked,
    name,
    placeholder,
    min,
    max,
    size = SIZES.MEDIUM,
    bgVariant = VARIANTS.PRIMARY,
    txtVariant = VARIANTS.SECONDARY,
    borderVariant,
    disabled = false,
    required = false,
    className,
    validate,
    onChange,
    onBlur,
    ...props
}) {

    const {
        touched,
        hasError,
        errorMessage,
        handleChange,
        handleBlur
    } = useFieldLogic({ validate, onChange, onBlur, disabled });

    const baseInputClasses = [
        styles.input,
        fieldStyles.field,
        uiStyles[size],
        classExists(bg(bgVariant), uiStyles)
            ? uiStyles[bg(bgVariant)]
            : uiStyles.bgPrimary,
        uiStyles[txt(txtVariant)],
        borderVariant && uiStyles[border(borderVariant)],
        hasError && fieldStyles.error,
        className
    ].filter(Boolean).join(' ');

    return <div className={fieldStyles.container}>
        <input
            className={baseInputClasses}
            id={name}
            type={type}
            checked={checked}
            name={name}
            value={value}
            placeholder={placeholder}
            min={min}
            max={max}
            disabled={disabled}
            required={required}
            aria-required={required}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-disabled={disabled}
            aria-invalid={hasError}
            aria-describedby={hasError ? `${name}-error` : undefined}
            role="textbox"
            {...props}
        />
        {
            hasError && <span
                className={fieldStyles.errorMessage}
                id={`${name}-error`}
                role="alert"
            >
                {errorMessage}
            </span>
        }
    </div>
}
