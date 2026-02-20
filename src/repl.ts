import console from "node:console";
import { CLICommand, State } from "./state.js";
import { commandExit, commandHelp, commandMap, commandMapb, commandExplore, commandCatch, commandInspect, commandPokedex } from "./commands.js";


export function cleanInput(input: string): string[] {
    // lowercase, 
    // then replace extra spaces (1+ spaces) to be 1 space between words using (\s+) flag (//g), 
    // then trim to remove spaces \n and \t from the begining and ending of the string,
    // then split by the single space between words to out clean words
    return input.toLowerCase().replace(/\s+/g, ' ').trim().split(" "); 
}

export function startREPL(state: State) {
    state.rl.prompt();
    
    state.rl.on('line', async (line: string) => {

        const words = cleanInput(line);

        if (words[0].length === 0) {   // if the input is empty
            state.rl.prompt();

        } else if (words[0] in state.commands) {
            try {

                if (await state.commands[words[0]].callback !== commandExit) {

                    if (words[0] === "explore") {
                        if (words[1])
                            await state.commands[words[0]].callback(state, words[1]);
                        else
                            console.log(`Enter the city name please`);
                    
                    } else if (words[0] === "catch" || words[0] === "inspect") {
                        if (words[1])
                            await state.commands[words[0]].callback(state, words[1]);
                        else
                            console.log(`Enter the pokemon name please`);
                    
                    } else {
                        await state.commands[words[0]].callback(state);
                    }
                    state.rl.prompt();
                }

                else {
                    await state.commands[words[0]].callback(state);
                }
                    
            }
            catch (err) {
                console.log(`ERROR`, err);
            }
            
        } else {
            console.log(`Unknown command`);
            state.rl.prompt();
        }
            
    });
    
}

export function getCommands(): Record<string, CLICommand> {
    return {
        exit: {
            name: "exit",
            description: "Exits the pokedex",
            callback: commandExit,
        },
        help: {
            name: "help",
            description: "Displays a help message",
            callback: commandHelp,
        },
        map: {
            name: "map",
            description: "Displays the names of next 20 location areas in the Pokemon world",
            callback: commandMap,
        },
        mapb: {
            name: "mapb",
            description: "Displays the names of previous 20 location areas in the Pokemon world",
            callback: commandMapb,
        },
        explore: {
            name: "explore",
            description: "Displays a list of all the Pokémon in a given area",
            callback: commandExplore,
        },
        catch: {
            name: "catch",
            description: "It takes the name of a Pokemon as an argument and adds them to the user's Pokedex",
            callback: commandCatch,
        },
        inspect: {
            name: "inspect",
            description: "It takes the name of a Pokemon as an argument and prints the name, height, weight, stats and type(s) of the Pokemon the user has caught",
            callback: commandInspect,
        },
        pokedex: {
            name: "pokedex",
            description: " It takes no arguments but prints a list of all the names of the Pokemon the user has caught",
            callback: commandPokedex,
        },
    };
  }