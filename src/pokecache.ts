export type CacheEntry<T> = {
    createdAt: number;
    val: T;
}

export class Cache {
    #cache = new Map<string, CacheEntry<any>>();
    #reapIntervalId: NodeJS.Timeout | undefined = undefined;
    #interval: number; // in milliseconds

    constructor(interval: number) {
        this.#interval = interval;
        this.#startReapLoop();
    }

    add<T>(key: string, val: T) {
        const currentTime = Date.now();
        const entry: CacheEntry<T> = { createdAt: currentTime, val: val };
        this.#cache.set(key, entry);
    }

    get<T>(key: string) {
        if (this.#cache.size !== 0) {
            if (this.#cache.has(key))
                return this.#cache.get(key)?.val;
            else
                return undefined;
        }
        else
            return undefined;
    }

    #reap = () => {
        if (this.#cache.size !== 0)
            for (const [key, entry] of this.#cache) {
                if (entry.createdAt < (Date.now() - this.#interval)) { // entry that is older than Date.now() - this.#interval
                    this.#cache.delete(key);
                }
            }
    }

    #startReapLoop() {
        this.#reapIntervalId = setInterval(this.#reap, this.#interval);
    }

    stopReapLoop() {
        clearInterval(this.#reapIntervalId);
        this.#reapIntervalId = undefined;
    }
}