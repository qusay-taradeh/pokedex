import { State } from "./state.js";
import { Area, PokeAPI, Pokemon } from "./pokeapi.js";
import { ShallowLocations } from "./pokeapi.js";


export async function commandHelp(state: State) {
    console.log(`Welcome to the Pokedex!\nUsage:\n\n`);
    for(const command in state.commands) {
        console.log(`${state.commands[command].name}: ${state.commands[command].description}`);
    }
}

export async function commandExit(state: State) {
    console.log("Closing the Pokedex... Goodbye!");
    state.rl.close();
    process.exit(0);
}

export async function commandMap(state: State) {
    const locations: ShallowLocations = await state.pokeapi.fetchLocations(state.nextLocationsURL);
    // Update the state after each fetch call
    state.nextLocationsURL = locations.next;
    state.prevLocationsURL = locations.previous;

    for (let index = 0; index < locations.results.length; index++) {
        const location = locations.results[index];
        console.log(location.name);
    }
}

export async function commandMapb(state: State) {
    const locations: ShallowLocations = await state.pokeapi.fetchLocations(state.prevLocationsURL);
    // Update the state after each fetch call
    state.nextLocationsURL = locations.next;
    state.prevLocationsURL = locations.previous;

    for (let index = 0; index < locations.results.length; index++) {
        const location = locations.results[index];
        console.log(location.name);
    }
}

export async function commandExplore(state: State, areaName: string) {
    const area: Area = await state.pokeapi.fetchLocation(areaName);

    console.log(`Exploring ${areaName}...\nFound Pokemon:`);

    for (let index = 0; index < area.pokemon_encounters.length; index++) {
        const pokemonName = area.pokemon_encounters[index].pokemon.name;
        console.log(`- ${pokemonName}`);
    }
}

export async function commandCatch(state: State, pokemonName: string) { 
    const pokemon: Pokemon = await state.pokeapi.fetchPokemon(pokemonName);
    console.log(`Throwing a Pokeball at ${pokemonName}...`);
    
    var chance = 0;

    // Levels depends on the experiences will be 3
    // Level 1: 0 --> 67
    // Level 2: 68 --> 134
    // Level 1: 135 --> ~200
    if (pokemon.base_experience >= 0 && pokemon.base_experience <= 67) {    // Level 1: Low ==> 1/2 Probability
        chance = Math.floor(Math.random() * 2);  // Could be 0 or 1 
        
    } else if (pokemon.base_experience >= 68 && pokemon.base_experience <= 134) {    // Level 2: Medium 1/4 Probability
        chance = Math.floor(Math.random() * 4);  // Could be 0, 1,...,3 

    } else if (pokemon.base_experience >= 135) {    // Level 3: Hard 1/6 Probability
        chance = Math.floor(Math.random() * 6);  // Could be 0, 1,...,5
        
    }

    if (chance === 1) {     // the user caught it
        state.pokedex[pokemonName] = pokemon;
        console.log(`${pokemonName} was caught!`);
        console.log(`You may now inspect it with the inspect command.`);
        chance = 0;     // Reset the chance
    } else {
        console.log(`${pokemonName} escaped!`);
    }

}

export async function commandInspect(state: State, pokemonName: string) {

    if (pokemonName in state.pokedex) {     // the user caught it
        // Logs the Name, Height, Weight
        console.log(`Name: ${state.pokedex[pokemonName].name}\nHeight: ${state.pokedex[pokemonName].height}\nWeight: ${state.pokedex[pokemonName].weight}\nStats:`);
        
        // Logs the stats
        for (let index = 0; index < state.pokedex[pokemonName].stats.length; index++) { 
            const stat = state.pokedex[pokemonName].stats[index];
            console.log(`\t-${stat.stat.name}: ${stat.base_stat}`);
            
        }

        // Logs the types
        console.log(`Types:`);
        for (let index = 0; index < state.pokedex[pokemonName].types.length; index++) {
            const pokemonType = state.pokedex[pokemonName].types[index];
            console.log(`\t- ${pokemonType.type.name}`);

        }

    } else {
        console.log(`you have not caught that pokemon`);
    }
}

export async function commandPokedex(state: State) {
    console.log(`Your Pokedex:`);
    for (const [pokemonName, pokemon] of Object.entries(state.pokedex)) {
        console.log(` - ${pokemonName}`);
    }
}