import { Cache } from "./pokecache.js";

export class PokeAPI {
    private static readonly baseURL = "https://pokeapi.co/api/v2/location-area";
    #cache = new Cache(300000);     // Cache for 300 seconds = 5 minutes

    constructor() { }

    async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
        if (pageURL && pageURL !== null && pageURL.length !== 0) {
            const cached = this.#cache.get(pageURL);
            if (cached !== undefined) {   // if the response is cached
                return cached as ShallowLocations;
            }

            else {                                          // if the response isn't cached
                const response = await fetch(pageURL, {
                    method: "GET",
                    mode: "cors",
                    headers: {
                        "Content-Type": "application/json",
                    }
                });

                const jsonObject = await response.json();
                this.#cache.add(pageURL, jsonObject);       // add the response into the cache

                return jsonObject as ShallowLocations;
            }


        } else {
            const cached = this.#cache.get(PokeAPI.baseURL);
            if (cached !== undefined) {   // if the response is cached
                return cached as ShallowLocations;
            }

            else {
                const response = await fetch(PokeAPI.baseURL, {
                    method: "GET",
                    mode: "cors",
                    headers: {
                        "Content-Type": "application/json",
                    }
                });

                const jsonObject = await response.json();
                this.#cache.add(PokeAPI.baseURL, jsonObject);       // add the response into the cache

                return jsonObject as ShallowLocations;
            }

        }
    }

    async fetchLocation(locationName: string): Promise<Area> {
        const fullURL = PokeAPI.baseURL + `/${locationName}/`;

        const cached = this.#cache.get(fullURL);
        if (cached !== undefined) {   // if the response is cached
            return cached as Area;
        }

        else {
            const response = await fetch(fullURL, {
                method: "GET",
                mode: "cors",
                headers: {
                    "Content-Type": "application/json",
                }
            });
            const result = await response.json();
            this.#cache.add(fullURL, result);       // add the response into the cache

            return result as Area;
        }
    }

    async fetchPokemon(pokemonName: string): Promise<Pokemon> {
        const fullURL = `https://pokeapi.co/api/v2/pokemon/${pokemonName}/`;

        const cached = this.#cache.get(fullURL);
        if (cached !== undefined) {   // if the response is cached
            return cached as Pokemon;
        }

        const response = await fetch(fullURL, {
            method: "GET",
            mode: "cors",
            headers: {
                "Content-Type": "application/json",
            }
        });
        const result = await response.json();
        this.#cache.add(fullURL, result);       // add the response into the cache

        return result as Pokemon;
    }
}

export type ShallowLocations = {
    count: number;
    next: string;
    previous: string;
    results: Location[];
};

export type Location = {
    name: string;
    url: string;
};

export type Area = {
    encounter_method_rates: EncounterMethodRate[]
    game_index: number
    id: number
    location: Location
    name: string
    names: Name[]
    pokemon_encounters: PokemonEncounter[]
}

export type Pokemon = {
    id: number
    name: string
    base_experience: number
    height: number
    is_default: boolean
    order: number
    weight: number
    stats: Stat[]
    types: Type[]
}

export type Stat = {
    base_stat: number
    effort: number
    stat: Stat2
}

export type Stat2 = {
    name: string
    url: string
}

export type Type = {
    slot: number
    type: Type2
}

export type Type2 = {
    name: string
    url: string
}

export type EncounterMethodRate = {
    encounter_method: EncounterMethod
    version_details: VersionDetail[]
}

export type EncounterMethod = {
    name: string
    url: string
}

export type VersionDetail = {
    rate: number
    version: Version
}

export type Version = {
    name: string
    url: string
}

export type Name = {
    language: Language
    name: string
}

export type Language = {
    name: string
    url: string
}

export type PokemonEncounter = {
    pokemon: BasicPokemon
    version_details: VersionDetail2[]
}

export type BasicPokemon = {
    name: string
    url: string
}

export type VersionDetail2 = {
    encounter_details: EncounterDetail[]
    max_chance: number
    version: Version2
}

export type EncounterDetail = {
    chance: number
    condition_values: any[]
    max_level: number
    method: Method
    min_level: number
}

export type Method = {
    name: string
    url: string
}

export type Version2 = {
    name: string
    url: string
}