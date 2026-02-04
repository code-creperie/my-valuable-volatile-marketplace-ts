// src/observable/Observable.ts
export type Subscriber<T> = (value: T) => void;
export class Observable<T> {
    private value: T;
    private subscribers: Subscriber<T>[] = [];

    constructor(initialValue: T) {
        this.value = initialValue;
    }

    get(): T {
        return this.value;
    }

    set(newValue: T): void {
        if (this.value !== newValue) {
            this.value = newValue;
            this.notify();
        }
    }

    subscribe(subscriber: Subscriber<T>): () => void {
        this.subscribers.push(subscriber);
        // Immediately call with current value
        subscriber(this.value);
        
        // Return unsubscribe function
        return () => {
            const index = this.subscribers.indexOf(subscriber);
            if (index > -1) {
                this.subscribers.splice(index, 1);
            }
        };
    }

    private notify(): void {
        for (const subscriber of this.subscribers) {
            subscriber(this.value);
        }
    }
}