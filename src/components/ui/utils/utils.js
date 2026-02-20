/**
 * @typedef {Object<string, string>} cssModule
 * This object represents imported style object from CSS Modules.
*/

/**
     * Function
     *
     * Capitalizes the first letter of string. The other letters are lowered.
     * ex:
     * capitalize(bob and alice) -> Bob and alice
     * capitalize(bob and ALICE) -> Bob and alice
     * capitalize(BOB AND ALICE) -> Bob and alice
     *
     * @param {string} str - string to be Capitalized.
     * @returns {string} - Capitalized `str`.
     */
export function capitalize(str) {
    if (!str) return '';

    return str.split('').map((char, index) => {
        return (index === 0) ? char.toUpperCase() : char.toLowerCase();

    }).join('');;
};

/**
 * Function
 *
 * Checks if a class exists within a CSS Module.
 *
 * @param {string} cssClass - css class whose existance will be tested.
 * @param {cssModule} cssModule - imported CSS Module.
 *
 * @returns {boolean} True if class exists, false if not.
 */
export function classExists(cssClass, cssModule) {
    return cssClass in cssModule;
};

/**
 * Function
 *
 * Prefixes variant name with `bg`.
 *
 * Eases the use of background variants.
 *
 * ex:
 * bg('primary') -> bgPrimary
 *
 * @param {Variant} variant - variant name.
 * @returns {string} - `bg` prefixed variant name in pascalCase.
 */
export function bg(variant) {
    return 'bg' + capitalize(variant);
}

/**
 * Function
 *
 * Prefixes variant name with `txt`.
 *
 * Eases the use of text variants.
 *
 * ex:
 * txt('primary') -> txtPrimary
 *
 * @param {Variant} variant - variant name.
 * @returns {string} - `txt` prefixed variant name in pascalCase.
 */
export function txt(variant) {
    return 'txt' + capitalize(variant);
}

/**
 * Function
 *
 * Prefixes variant name with `border`.
 *
 * Eases the use of border variants.
 *
 * ex:
 * border('primary') -> borderPrimary
 *
 * @param {Variant} variant - variant name.
 * @returns {string} - `border` prefixed variant name in pascalCase.
 */
export function border(variant) {
    return 'border' + capitalize(variant);
}
