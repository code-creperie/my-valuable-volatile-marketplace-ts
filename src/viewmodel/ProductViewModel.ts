// src/viewmodel/ProductViewModel.ts
import { Observable, ObservableArray } from '../observable';
import { Product } from '../model/Product';
import { Repository } from '../model/Repository';
import { ProductDTO, CommentDTO } from './dto';

export class ProductViewModel {
    private repository: Repository;

    // Observable properties for the View to bind to
    // Note: We expose DTOs, not Model objects!
    public readonly products: ObservableArray<ProductDTO>;

    // Form fields as observables (for two-way binding)
    public readonly newProductName: Observable<string>;
    public readonly newProductDescription: Observable<string>;
    public readonly newProductPrice: Observable<string>;

    constructor(repository: Repository) {
        this.repository = repository;

        // Initialize observables
        this.products = new ObservableArray<ProductDTO>();

        // Form field observables
        this.newProductName = new Observable<string>('');
        this.newProductDescription = new Observable<string>('');
        this.newProductPrice = new Observable<string>('');

        // Load initial data
        this.loadProducts();
    }

    // Transform Model objects to DTOs
    private toProductDTO(product: Product): ProductDTO {
        const comments: CommentDTO[] = product.getComments().map(comment => ({
            author: comment.getAuthor(),
            text: comment.getText()
        }));

        return {
            id: product.getId(),
            name: product.getName(),
            description: product.getDescription(),
            formattedPrice: `$${product.getPrice().toFixed(2)}`,
            comments: comments
        };
    }

    loadProducts(): void {
        const allProducts = this.repository.getProducts();
        const productDTOs = allProducts.map(p => this.toProductDTO(p));
        this.products.setAll(productDTOs);
    }

    clearForm(): void {
        this.newProductName.set('');
        this.newProductDescription.set('');
        this.newProductPrice.set('');
    }

    createProduct(): void {
        const name = this.newProductName.get();
        const description = this.newProductDescription.get();
        const priceStr = this.newProductPrice.get();

        // Basic validation
        if (!name.trim() || !description.trim() || !priceStr.trim()) {
            alert('Please fill in all fields');
            return;
        }

        const price = parseFloat(priceStr);
        if (isNaN(price) || price <= 0) {
            alert('Please enter a valid price');
            return;
        }

        const newProduct = new Product(name, description, price);
        this.repository.addProduct(newProduct);
        
        // Transform to DTO before adding to observable array
        const productDTO = this.toProductDTO(newProduct);
        this.products.push(productDTO);
        
        // Clear the form fields
        this.clearForm();
    }
}