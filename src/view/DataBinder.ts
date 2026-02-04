// src/view/DataBinder.ts
import { Observable } from '../observable/Observable';
import { ObservableArray } from '../observable/ObservableArray';

export class DataBinder {
    private viewModel: any;

    constructor(viewModel: any) {
        this.viewModel = viewModel;
    }

    bindInput(inputElement: HTMLInputElement | HTMLTextAreaElement, property: string): void {
        const observable = this.viewModel[property] as Observable<string>;
        
        // When user types in the input, update the ViewModel
        inputElement.addEventListener('input', () => {
            observable.set(inputElement.value);
        });

        // When ViewModel property changes, update the input
        observable.subscribe((newValue: string) => {
            if (inputElement.value !== newValue) {
                inputElement.value = newValue;
            }
        });
    }

    bindList<T>(
        containerElement: HTMLElement, 
        property: string, 
        renderItem: (item: T) => HTMLElement
    ): void {
        const observableArray = this.viewModel[property] as ObservableArray<T>;
        
        // Direction: ViewModel -> View (one-way)
        // When the array changes, re-render the entire list
        observableArray.subscribe((items: T[]) => {
            containerElement.innerHTML = '';
            if (items && items.length > 0) {
                items.forEach(item => {
                    const element = renderItem(item);
                    containerElement.appendChild(element);
                });
            }
        });
    }

    bindClick(buttonElement: HTMLElement, methodName: string): void {
        buttonElement.addEventListener('click', (event) => {
            event.preventDefault();
            const method = this.viewModel[methodName] as () => void;
            method.call(this.viewModel);
        });
    }
}