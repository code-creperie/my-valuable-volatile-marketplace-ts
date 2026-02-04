// src/model/Comment.ts

export class Comment {
    private id: number;
    private text: string;
    private author: string;

    constructor(id: number, text: string, author: string) {
        this.id = id;
        this.text = text;
        this.author = author;
    }

    getId(): number { return this.id; }
    getText(): string { return this.text; }
    getAuthor(): string { return this.author; }
}