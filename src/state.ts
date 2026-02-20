import { createInterface, type Interface } from "readline";
import { getCommands } from "./repl.js";
import { PokeAPI, Pokemon } from "./pokeapi.js";

export type State = {
    commands: Record<string, CLICommand>;
    rl: Interface;
    pokeapi: PokeAPI;
    nextLocationsURL: string;
    prevLocationsURL: string;
    pokedex: Record<string, Pokemon>;
};

export function initState(): State {
    const state: State = {
        commands: getCommands(),
        
        rl : createInterface({
            input: process.stdin,
            output: process.stdout,
            prompt: "Pokedex > ",
        }),

        pokeapi: new PokeAPI,

        nextLocationsURL: "",

        prevLocationsURL: "",

        pokedex: {},

    };
   return state;
}

export type CLICommand = {
    name: string;
    description: string;
    callback: (state: State, ...args: string[]) => Promise<void>;
};
