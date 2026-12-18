import React, { useId } from "react";

// Paths traced from the supplied symbol sheet on a 96 × 96 grid.
const icons = {
    Normal: {
        color: "#fffde2",
        path: `M49 10 Q53 35 58 36 Q66 36 82 30 Q66 43 65 49 Q66 55 82 68
               Q66 61 58 62 Q53 63 49 86 Q44 63 40 62 Q34 61 15 68
               Q31 55 33 49 Q32 44 15 29 Q33 36 40 36 Q45 35 49 10Z`
    },
    Fire: {
        color: "#ff3e16",
        path: `M43 10 C61 15 64 29 63 47 Q76 46 81 36 Q89 52 69 64
               Q81 62 88 55 C71 100 19 94 12 59 Q16 65 22 67 Q6 45 26 29
               Q20 42 29 51 C22 31 60 27 43 10Z
               M33 81 C27 75 42 77 31 66 Q40 66 42 73
               C47 64 27 63 51 52 C43 65 56 56 53 70 Q58 65 64 65
               C52 72 67 77 62 82 C55 87 39 87 33 81Z`
    },
    Water: {
        color: "#00afe2",
        path: `M78 18 C54 24 55 36 70 52 C87 71 67 86 43 83
               C20 80 7 63 19 43 C28 28 46 21 78 18Z
               M31 72 C33 66 55 72 53 78 C51 84 29 78 31 72Z`
    },
    Grass: {
        color: "#82e810",
        path: `M61 10 C31 17 14 35 14 52 Q14 70 36 75 Q37 82 43 88 H51
               Q48 81 49 76 C92 69 94 43 61 10Z
               M41 79 Q36 74 40 62 Q31 54 20 56 Q28 52 40 58 L41 49
               Q34 41 24 43 Q31 37 42 44 L44 38 Q41 31 32 29 Q41 28 45 34
               Q50 23 55 19 L49 33 Q60 27 69 32 Q60 29 48 38 L46 45
               Q62 36 74 45 Q60 40 45 50 L43 62 Q55 52 72 58
               Q52 57 42 67 Q42 73 41 79Z`
    },
    Electric: {
        color: "#ffeb00",
        path: `M57 9 44 40 80 30 40 88 54 49 15 60Z`
    },
    Ice: {
        color: "#6ad4e9",
        path: `M45 12 H51 V19 L56 15 60 20 51 26 V42 L66 34 67 24 73 25 72 31
               78 28 81 33 75 36 81 39 78 44 69 40 55 48 69 56 78 52 81 57 75 60
               81 63 78 68 72 65 73 71 67 72 66 62 51 54 V70 L60 76 56 81 51 77
               V84 H45 V77 L40 81 36 76 45 70 V54 L30 62 29 72 23 71 24 65 18 68
               15 63 21 60 15 57 18 52 27 56 41 48 27 40 18 44 15 39 21 36 15 33
               18 28 24 31 23 25 29 24 30 34 45 42 V26 L36 20 40 15 45 19Z`
    },
    Fighting: {
        color: "#e86220",
        path: `M20 19 H30 Q32 19 32 21 V43 Q32 45 30 45 H20 Q18 45 18 43 V21 Q18 19 20 19Z
               M36 15 H45 Q47 15 47 17 V42 Q47 44 45 44 H36 Q34 44 34 42 V17 Q34 15 36 15Z
               M51 15 H61 Q63 15 63 17 V42 Q63 44 61 44 H51 Q49 44 49 42 V17 Q49 15 51 15Z
               M68 19 H77 Q79 19 79 21 V43 Q79 45 77 45 H68 Q66 45 66 43 V21 Q66 19 68 19Z
               M18 50 21 47 H46 L49 50 V58 L46 61 H40 L36 65 V71 L33 74 H21 L18 71Z
               M34 77 H37 L41 73 V67 L44 64 H50 L54 60 V50 L57 47 H76 L79 50 V71
               L76 74 H66 L63 77 V84 H34Z`
    },
    Poison: {
        color: "#962caa",
        path: `M29 27 C29 10 69 10 69 27 Q69 37 57 41 V44 Q49 48 41 44 V41 Q29 37 29 27Z
               M38 28 A10.8 7 0 1 0 59.6 28 A10.8 7 0 1 0 38 28Z
               M25 45 A5.4 5.4 0 1 0 16 46 A5.6 5.6 0 1 0 21 54
               L38 61 29 65 A5.6 5.6 0 1 0 22 71 A5.5 5.5 0 1 0 31 73
               L49 65 66 73 A5.5 5.5 0 1 0 75 71 A5.6 5.6 0 1 0 68 65 L59 61
               76 54 A5.6 5.6 0 1 0 81 46 A5.4 5.4 0 1 0 72 45 L49 56Z`
    },
    Ground: {
        color: "#dea01b",
        path: `M15 25 Q15 19 21 19 H76 Q81 19 81 26 Q81 31 78 33
               L25 45Z M27 51 76 40 64 65 37 71Z M39 76 61 71 55 83 Q53 88 44 86Z`
    },
    Flying: {
        color: "#699da5",
        path: `M14 71 C26 47 62 79 73 51
               C81 27 46 19 43 40 C41 55 61 57 61 46
               C61 40 52 39 53 45 C55 41 60 46 56 48
               C49 52 47 40 55 39 C67 37 68 55 56 58
               C39 62 28 43 37 28 C50 7 87 18 85 47
               C82 86 33 52 14 71Z M15 73 Q31 61 45 77 Q29 68 15 73Z`
    },
    Psychic: {
        color: "#ff65c5",
        path: `M7 48 C25 5 73 5 91 48 C73 91 25 91 7 48Z
               M16 48 Q23 34 37 27 C16 54 41 80 60 65 C73 55 72 40 61 27
               Q75 35 81 48 C65 79 33 79 16 48Z
               M39 47 C49 55 54 40 45 35 C61 33 63 54 51 57 Q42 58 39 47Z`
    },
    Bug: {
        color: "#cada00",
        path: `M18 26 C30 6 65 6 77 26 C54 25 47 71 69 64 L48 87 24 64
               C51 74 42 26 18 26Z
               M14 35 C20 22 42 49 35 58 C28 66 8 49 14 35Z
               M82 35 C76 22 53 49 60 58 C67 66 87 49 82 35Z`
    },
    Rock: {
        color: "#a89952",
        path: `M30 37 46 10 H52 L59 23 50 51 30 45Z
               M62 30 75 54 V58 L54 51Z M14 68 25 48 48 55 40 78 H19Z
               M52 56 81 64 V73 H70 V77 H44Z M29 80 H58 V83 H29Z`
    },
    Ghost: {
        color: "#865a99",
        path: `M12 47 C12 3 81 0 84 43 Q86 63 67 82 H57 L55 79
               Q12 80 12 47Z
               M28 42 A6.5 14 0 1 0 41 42 A6.5 14 0 1 0 28 42Z
               M55 42 A6.5 14 0 1 0 68 42 A6.5 14 0 1 0 55 42Z`
    },
    Dragon: {
        color: "#fb8b00",
        path: `M70 27 C44 9 12 28 48 60 L43 32 82 72
               C64 96 14 78 14 42 C14 11 47 4 70 27Z M54 54 63 64 55 61Z`
    },
    Dark: {
        color: "#5a6877",
        path: `M36 16 A15.5 15.5 0 1 0 59 16 C99 28 93 82 48 82 C4 82 -5 31 36 16Z`
    },
    Steel: {
        color: "#bbbcc1",
        path: `M12 37 22 19 H34 L38 26 H27 L20 37 25 47 H17Z
               M84 37 74 19 H62 L58 26 H69 L76 37 71 47 H79Z
               M31 73 36 66 42 76 H54 L60 66 65 73 58 84 H38Z
               M31 36 H65 L48 65Z`
    },
    Fairy: {
        color: "#ff9aca",
        path: `M48 12 C53 29 56 31 70 25 Q52 34 48 62 Q44 34 26 25 C40 31 43 29 48 12Z
               M21 21 C7 61 43 49 47 84 C16 76 0 53 21 21Z
               M75 21 C89 61 53 49 49 84 C80 76 96 53 75 21Z`
    }
};

export default function TypeIcon({ type }) {
    const id = useId();
    const { color, path } = icons[type];

    return (
        <svg viewBox="0 0 96 96" aria-hidden="true">
            <defs>
                <radialGradient id={`${id}-orb`}>
                    <stop stopColor={color} />
                    <stop offset="0.48" stopColor={color} stopOpacity="0.95" />
                    <stop offset="0.93" stopColor={color} stopOpacity="0.55" />
                    <stop offset="1" stopColor={color} stopOpacity="0.92" />
                </radialGradient>
                <radialGradient id={`${id}-glint`} cx="31%" cy="20%" r="26%">
                    <stop stopColor="white" stopOpacity="0.87" />
                    <stop offset="0.55" stopColor="white" stopOpacity="0.38" />
                    <stop offset="1" stopColor="white" stopOpacity="0" />
                </radialGradient>
            </defs>
            <circle cx="48" cy="48" r="48" fill="black" />
            <circle cx="48" cy="48" r="48" fill={`url(#${id}-orb)`} />
            <path d={path} fill="black" fillRule="evenodd" />
            <circle cx="48" cy="48" r="48" fill={`url(#${id}-glint)`} />
        </svg>
    );
}
