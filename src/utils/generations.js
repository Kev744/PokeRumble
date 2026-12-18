// The filenames use Roman numerals and cannot be sorted alphabetically.
const numerals = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX"];

export const generations = numerals.map((_, index) => index + 1);

export function generationImage(number) {
    return require(`../gen/Gen${numerals[number - 1]}.png`);
}
