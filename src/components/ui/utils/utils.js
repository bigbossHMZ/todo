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
     * @returns
     */
export function capitalize(str) {
    if (!str) return;

    return str.split('').map((char, index) => {
        return (index === 0) ? char.toUpperCase() : char.toLowerCase();

    }).join('');;
}
