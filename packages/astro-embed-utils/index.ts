class LRU<K, V> extends Map<K, V> {
	private readonly maxSize: number;

	constructor(maxSize: number) {
		super();
		this.maxSize = maxSize;
	}

	override get(key: K): V | undefined {
		const value = super.get(key);
		if (value) this.#touch(key, value);
		return value;
	}

	override set(key: K, value: V): this {
		this.#touch(key, value);
		if (this.size > this.maxSize) this.delete(this.keys().next().value!);
		return this;
	}

	#touch(key: K, value: V): void {
		this.delete(key);
		super.set(key, value);
	}
}

/** A `fetch`-compatible function. */
export type FetchFn = typeof globalThis.fetch;

/** Options accepted by functions created with `makeSafeGetter()`. */
export interface SafeGetOptions {
	/** Custom `fetch` implementation to use instead of the global `fetch`. */
	fetch?: FetchFn | undefined;
}

const formatError = (...lines: string[]) => lines.join('\n         ');

/**
 * Fetch a URL and parse it as JSON, but catch errors to stop builds erroring.
 * @param url URL to fetch
 * @param options Options, e.g. a custom `fetch` implementation
 * @returns {Promise<Record<string, any> | undefined>}
 */
export const safeGet = makeSafeGetter<Record<string, any>>((res) => res.json());

/** Factory to create safe, caching fetch functions. */
export function makeSafeGetter<T>(
	handleResponse: (res: Response) => T | Promise<T>,
	{ cacheSize = 1000 }: { cacheSize?: number } = {}
) {
	const cache = new LRU<string, T>(cacheSize);
	return async function safeGet(
		url: string,
		{ fetch = globalThis.fetch }: SafeGetOptions = {}
	): Promise<T | undefined> {
		try {
			const cached = cache.get(url);
			if (cached) return cached;
			const response = await fetch(url);
			if (!response.ok)
				throw new Error(
					formatError(
						`Failed to fetch ${url}`,
						`Error ${response.status}: ${response.statusText}`
					)
				);
			const result = await handleResponse(response);
			cache.set(url, result);
			return result;
		} catch (e: any) {
			console.error(formatError(`[error]  astro-embed`, e?.message ?? e));
			return undefined;
		}
	};
}
