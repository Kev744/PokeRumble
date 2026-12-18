import { encryptStorage } from "./storage";
import Pokemon from "../data/pokemon.json";

export default class Const {
    static pokedexbyLang({ lang }) {
        const saved = encryptStorage.getItem('pokemonNorm', false)?.[lang];
        const ids = new Set(Array.isArray(saved) ? saved : []);
        return Pokemon.filter(pokemon => ids.has(pokemon.id)).map(pokemon => ({
            id: pokemon.id,
            gen: pokemon.gen,
            name: pokemon.names[lang]
        }));
    }
}
