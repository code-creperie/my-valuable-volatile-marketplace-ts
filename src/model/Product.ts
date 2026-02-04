// src/model/Product.ts

import { Comment } from './Comment';

export class Product {
    private id: number;
    private name: string;
    private description: string;
    private price: number;
    private comments: Comment[];

    constructor(id: number, name: string, description: string, price: number, comments: Comment[]);
    constructor(name: string, description: string, price: number);
    constructor(
        idOrName: number | string,
        nameOrDescription: string,
        descriptionOrPrice: string | number,
        price?: number,
        comments?: Comment[]
    ) {
        if (typeof idOrName === 'number') {
            this.id = idOrName;
            this.name = nameOrDescription;
            this.description = descriptionOrPrice as string;
            this.price = price!;
            this.comments = comments!;
        } else {
            this.id = 0;
            this.name = idOrName;
            this.description = nameOrDescription;
            this.price = descriptionOrPrice as number;
            this.comments = [];
        }
    }

    setId(id: number): void { this.id = id; }
    getId(): number { return this.id; }
    getName(): string { return this.name; }
    getDescription(): string { return this.description; }
    getPrice(): number { return this.price; }
    getComments(): Comment[] { return this.comments; }
}