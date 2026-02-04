// src/model/Repository.ts

import { Product } from './Product';
import { Comment } from './Comment';

export class Repository {
    private products: Product[];

    constructor() {
        this.products = [];
        this.initializeSampleData();
    }

    private initializeSampleData(): void {
        const singletonMug = new Product(1, "Singleton Mug", "A mug that ensures you never have more than one sip at a time.", 15.99, [
            new Comment(1, "Keeps my coffee consumption under control!", "JavaJuggler"),
            new Comment(2, "I tried to pour more coffee, but it refused!", "CodeCaffeinator")
        ]);

        const factoryTea = new Product(2, "Factory Method Tea", "Tea bags that instantiate different flavors randomly.", 9.99, [
            new Comment(3, "Every cup is a surprise!", "TeaFactoryMaster"),
            new Comment(4, "Got peppermint when I wanted chamomile... interesting concept!", "FlavorFluctuator")
        ]);

        const observerNotebook = new Product(3, "Observer Notebook", "Updates itself whenever you write in another notebook.", 25.49, [
            new Comment(5, "Now my notes sync without Wi-Fi!", "SyncScribe"),
            new Comment(6, "Unfortunately, it also copies my mistakes.", "BugCatcher")
        ]);

        const decoratorShoes = new Product(4, "Decorator Shoes", "Shoes that dynamically attach accessories for different occasions.", 79.99, [
            new Comment(7, "Went from sneakers to formal shoes in seconds!", "AccessoRiser"),
            new Comment(8, "I added too many accessories, now they look ridiculous.", "FashionOverload")
        ]);

        const proxyMirror = new Product(5, "Proxy Mirror", "Only shows your reflection when authorized.", 49.99, [
            new Comment(9, "Finally, a mirror that respects my privacy!", "ReflectionRebel"),
            new Comment(10, "It locked me out of my own reflection...", "PrivacyPunisher")
        ]);

        this.products.push(singletonMug);
        this.products.push(factoryTea);
        this.products.push(observerNotebook);
        this.products.push(decoratorShoes);
        this.products.push(proxyMirror);
    }

    getProducts(): Product[] {
        return this.products;
    }

    addProduct(product: Product): void {
        const lastProduct = this.products[this.products.length - 1];
        product.setId(lastProduct.getId() + 1);
        this.products.push(product);
    }
}