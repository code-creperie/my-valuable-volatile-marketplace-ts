// src/app.ts

import { Repository } from './model/Repository';
import { ProductViewModel } from './viewmodel/ProductViewModel';
import { ProductView } from './view/ProductView';

document.addEventListener('DOMContentLoaded', () => {
    const repository = new Repository();
    const viewModel = new ProductViewModel(repository);
    const view = new ProductView(viewModel);
});