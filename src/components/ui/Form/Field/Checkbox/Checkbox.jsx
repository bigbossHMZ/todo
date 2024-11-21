import { capitalize, INPUT_TYPES, SIZES, VARIANTS } from '@/components/ui/';
import React from 'react';
import '../../../../../types/types';
import * as uiStyles from '../../../styles/ui.module.css';
import * as styles from './Checkbox.module.css';


/**
 *
 * @param {Object} props
 * @param {boolean} props.checked - Checked state of checkbox.
 * @param {string} [props.name]- Checked state of checkbox.
 * @param {Size} [props.size='medium'] - Inidcates the size of the checkbox.
 * @param {Variant} [props.bgVariant='primary'] - Background variant of checkbox.
 * @param {Variant} [props.borderVariant] - border variant of checkbox.
 * @param {boolean} [round=false] - Indicates wether the checkbox is rounded.
 * @param {function} [props.onChange] - A function to handle onChange event.
 * @param {boolean} [props.disabled=false] - Disabled state.
 * @param {boolean} [props.required=false] - Disabled state.
 * @param {string} [props.className] - Any additional css classes.
 * @returns {JSX.Element}
 */
export default function Checkbox({
    checked,
    name,
    size = SIZES.MEDIUM,
    bgVariant = VARIANTS.PRIMARY,
    borderVariant,
    round = false,
    onChange,
    required = false,
    disabled = false,
    className,
    ...props
}) {

    const handleCheckedChange = (e) => {
        onChange?.(e);
    }

    const inputClasses = [
        styles.checkbox,
        styles[size],
        uiStyles['bg' + capitalize(bgVariant)],
        borderVariant && uiStyles['border' + capitalize(borderVariant)],
        round && uiStyles.round,
        className
    ].filter(Boolean).join(' ')

    return <input
        checked={checked}
        name={name}
        id={name}
        className={inputClasses}
        type={INPUT_TYPES.CHECKBOX}
        onChange={handleCheckedChange}
        required={required}
        disabled={disabled}
        aria-required={required}
    />
}
