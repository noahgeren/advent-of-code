export default class HashSet<T> implements Set<T> {
	[Symbol.toStringTag] = "HashSet";

	private _map = new Map<string | number, T>();
	private hashFunction: (value: T) => number | string;

	constructor(
		hashFunction: (value: T) => number | string,
		iterable?: Iterable<T> | null | undefined
	) {
		this.hashFunction = hashFunction;
		if (iterable) {
			for (const value of iterable) {
				this.add(value);
			}
		}
	}
	add(value: T): this {
		this._map.set(this.hashFunction(value), value);
		return this;
	}
	addAll(...values: T[]): this {
		values.forEach((value) => this.add(value));
		return this;
	}
	clear(): void {
		this._map.clear();
	}
	delete(value: T): boolean {
		return this._map.delete(this.hashFunction(value));
	}
	forEach(callbackfn: (value: T, value2: T, set: HashSet<T>) => void): void {
		this._map.forEach((value) => callbackfn(value, value, this));
	}
	has(value: T): boolean {
		return this._map.has(this.hashFunction(value));
	}
	entries(): SetIterator<[T, T]> {
		return [...this._map.values()]
			.map((val) => [val, val] as [T, T])
			[Symbol.iterator]();
	}
	keys(): SetIterator<T> {
		return this._map.values();
	}
	values(): SetIterator<T> {
		return this._map.values();
	}
	map(mapFn: (value: T) => T): HashSet<T> {
		return new HashSet<T>(this.hashFunction, [...this.values()].map(mapFn));
	}
	flatMap(mapFn: (value: T) => T | T[]): HashSet<T> {
		return new HashSet<T>(
			this.hashFunction,
			[...this.values()].flatMap(mapFn)
		);
	}
	get size() {
		return this._map.size;
	}
	[Symbol.iterator](): SetIterator<T> {
		return this.values();
	}
}
