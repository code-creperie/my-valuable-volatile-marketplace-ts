// src/view/ProductView.ts
import { ProductViewModel } from '../viewmodel/ProductViewModel';
import { ProductDTO } from '../viewmodel/dto';  // ✅ View only knows about DTOs
import { DataBinder } from './DataBinder';

export class ProductView {
    private viewModel: ProductViewModel;
    private binder: DataBinder;

    // DOM element references
    private productNameInput: HTMLInputElement;
    private productDescriptionInput: HTMLTextAreaElement;
    private productPriceInput: HTMLInputElement;
    private createButton: HTMLButtonElement;
    private productListContainer: HTMLDivElement;

    constructor(viewModel: ProductViewModel) {
        this.viewModel = viewModel;
        this.binder = new DataBinder(viewModel);

        this.productNameInput = document.getElementById('productName') as HTMLInputElement;
        this.productDescriptionInput = document.getElementById('productDescription') as HTMLTextAreaElement;
        this.productPriceInput = document.getElementById('productPrice') as HTMLInputElement;
        this.createButton = document.getElementById('createButton') as HTMLButtonElement;
        this.productListContainer = document.getElementById('productList') as HTMLDivElement;

        this.setupBindings();
    }

    private setupBindings(): void {
        // Two-way bindings for form inputs
        this.binder.bindInput(this.productNameInput, 'newProductName');
        this.binder.bindInput(this.productDescriptionInput, 'newProductDescription');
        this.binder.bindInput(this.productPriceInput, 'newProductPrice');

        // Button click binding
        this.binder.bindClick(this.createButton, 'createProduct');

        // List binding with render function
        this.binder.bindList(
            this.productListContainer, 
            'products', 
            (product: ProductDTO) => this.renderProduct(product)
        );
    }

    private renderProduct(product: ProductDTO): HTMLElement {
        const div = document.createElement('div');
        div.className = 'product-card';

        let commentsHtml = '';
        if (product.comments && product.comments.length > 0) {
            commentsHtml = '<div class="product-comments"><strong>Reviews:</strong>';
            product.comments.forEach(comment => {
                commentsHtml += `<div class="comment">- ${comment.author}: "${comment.text}"</div>`;
            });
            commentsHtml += '</div>';
        }

        div.innerHTML = `
            <h3 class="product-name">${product.name}</h3>
            <div class="product-price">${product.formattedPrice}</div>
            <div class="product-description">${product.description}</div>
            ${commentsHtml}
        `;

        return div;
    }
}