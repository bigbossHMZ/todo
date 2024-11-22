import { capitalize } from "@/components/ui/utils";
import { SIZES, VARIANTS } from "@components/ui/constants";
import React from "react";
import '../../../types/types.js';
import * as uiStyles from '../styles/ui.module.css';
import * as styles from './Button.module.css';


/**
 * Component
 *
 * Generic button component.
 *
 * @param {Object} props
 * @param {'button' | 'submit' | 'reset'} [props.type='button'] - Button type.
 * @param {React.ReactNode} props.children - Button content.
 * @param {string} [props.className] - Additionnal CSS Classes.
 * @param {Variant} [props.bgVariant='primary'] - Button background variant.
 * @param {Variant} [props.txtVariant='secondary'] - Button text variant.
 * @param {Variant} [props.borderVariant] - Button border variant.
 * @param {boolean} [props.fill] - In the case of an svg, indicates if the icon should be filled with text color. If left to false, only the `color` attribute will be painted.
 * @param {Size} [props.size='medium'] - Button size.
 * @param {boolean} [round] - Indicates if the button should be round (content be height=width)/
 * @param {boolean} [props.disabled=false] - Disabled state.
 * @param {function} [props.onClick] - Click handler.
 * @returns {JSX.Element}
 */
export default function Button({
    type = 'button',
    children,
    className,
    bgVariant = VARIANTS.PRIMARY,
    txtVariant = VARIANTS.SECONDARY,
    borderVariant,
    fill,
    size = SIZES.MEDIUM,
    round = false,
    disabled = false,
    onClick,
    ...props
}) {

    const buttonClasses = [
        styles.button,
        uiStyles[size],
        bgVariant && uiStyles['bg' + capitalize(bgVariant)],
        txtVariant && uiStyles['txt' + capitalize(txtVariant)],
        borderVariant && uiStyles['border' + capitalize(borderVariant)],
        fill && uiStyles.fill,
        round && styles.round,
        className
    ].filter(Boolean).join(' ');

    return <button
        type={type}
        onClick={onClick}
        className={buttonClasses}
        disabled={disabled}
        {...props}
    >
        {children}
    </button>
}
