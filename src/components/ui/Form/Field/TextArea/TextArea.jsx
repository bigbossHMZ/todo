import { SIZES, VARIANTS } from "@/components/ui/constants";
import { capitalize } from "@/components/ui/utils";
import React from "react";
import '../../../../../types/types';
import * as uiStyles from '../../../styles/ui.module.css';
import useFieldLogic from "../hooks/useFieldLogic";
import * as fieldStyles from '../styles/field.module.css';
import * as styles from './TextArea.module.css';


/**
 *
 * @param {Object} props
 * @param {string} [props.value] - `value` state of text area.
 * @param {string} [props.name] - `name` attribute of text area.
 * @param {string} [props.placeholder] - `placeholder` attribute of text area.
 * @param {number} [props.cols=35] - `cols` attribute of text area. Defaults to 35.
 * @param {number} [props.rows=4] - `rows` attribute of text area. Defaults to 4.
 * @param {Size} [props.size=medium] - Size of text area. Default to `medium`.
 * @param {Variant} [props.bgVariant='primary'] - Background variant of text area.
 * @param {Variant} [props.txtVariant='secondary'] - Text variant of text area.
 * @param {Variant} [props.borderVariant] - Border variant of text area.
 * @param {boolean} [props.disabled=false] - Flag to indicatate if text area is disabled.
 * @param {boolean} [props.required=false] - Flag to indicate if text area is required.
 * @param {string} [props.className] - Any addtional CSS classeName.
 * @param {ValidationFn} [props.validate] - A function to validation input.
 * @param {function} [props.onChange] - A function to validation input.
 * @param {function} [props.onBlur] - A function to validation input.
 * @returns {JSX.Element}
 */
export default function BaseTextArea({
    value,
    name,
    placeholder = 'Input...',
    cols = 35,
    rows = 4,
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
    } = useFieldLogic({ validate, onChange, onBlur })

    const textAreaClasses = [
        styles.textArea,
        fieldStyles.field,
        uiStyles['bg' + capitalize(bgVariant)],
        uiStyles['txt' + capitalize(txtVariant)],
        borderVariant && uiStyles['border' + capitalize(borderVariant)],
        uiStyles[size],
        hasError && fieldStyles.error,
        className,
    ].filter(Boolean).join(' ')

    return <div className={fieldStyles.container}>
        <textarea
            className={textAreaClasses}
            name={name}
            id={name}
            value={value}
            placeholder={placeholder}
            cols={cols}
            rows={rows}
            required={required}
            disabled={disabled}
            aria-required={required}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={hasError}
            aria-describedby={hasError ? `${name}-error` : undefined}
            {...props}
        ></textarea>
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
