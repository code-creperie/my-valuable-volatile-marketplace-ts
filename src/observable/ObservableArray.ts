// src/observable/ObservableArray.ts

export type ArraySubscriber<T> = (items: T[]) => void;

export class ObservableArray<T> {
    private items: T[] = [];
    private subscribers: ArraySubscriber<T>[] = [];

    constructor(initialItems: T[] = []) {
        this.items = [...initialItems];
    }

    getAll(): T[] {
        return [...this.items];
    }

    get(index: number): T | undefined {
        return this.items[index];
    }

    push(item: T): void {
        this.items.push(item);
        this.notify();
    }

    remove(index: number): void {
        if (index > -1 && index < this.items.length) {
            this.items.splice(index, 1);
            this.notify();
        }
    }

    clear(): void {
        this.items = [];
        this.notify();
    }

    setAll(items: T[]): void {
        this.items = [...items];
        this.notify();
    }

    get length(): number {
        return this.items.length;
    }

    subscribe(subscriber: ArraySubscriber<T>): () => void {
        this.subscribers.push(subscriber);
        subscriber(this.getAll());
        
        return () => {
            const index = this.subscribers.indexOf(subscriber);
            if (index > -1) {
                this.subscribers.splice(index, 1);
            }
        };
    }

    private notify(): void {
        const currentItems = this.getAll();
        for (const subscriber of this.subscribers) {
            subscriber(currentItems);
        }
    }
}