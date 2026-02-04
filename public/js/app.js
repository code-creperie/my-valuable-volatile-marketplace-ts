"use strict";
(() => {
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __esm = (fn, res) => function __init() {
    return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
  };
  var __commonJS = (cb, mod) => function __require() {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  };

  // src/model/Product.ts
  var Product;
  var init_Product = __esm({
    "src/model/Product.ts"() {
      "use strict";
      Product = class {
        constructor(idOrName, nameOrDescription, descriptionOrPrice, price, comments) {
          if (typeof idOrName === "number") {
            this.id = idOrName;
            this.name = nameOrDescription;
            this.description = descriptionOrPrice;
            this.price = price;
            this.comments = comments;
          } else {
            this.id = 0;
            this.name = idOrName;
            this.description = nameOrDescription;
            this.price = descriptionOrPrice;
            this.comments = [];
          }
        }
        setId(id) {
          this.id = id;
        }
        getId() {
          return this.id;
        }
        getName() {
          return this.name;
        }
        getDescription() {
          return this.description;
        }
        getPrice() {
          return this.price;
        }
        getComments() {
          return this.comments;
        }
      };
    }
  });

  // src/model/Comment.ts
  var Comment;
  var init_Comment = __esm({
    "src/model/Comment.ts"() {
      "use strict";
      Comment = class {
        constructor(id, text, author) {
          this.id = id;
          this.text = text;
          this.author = author;
        }
        getId() {
          return this.id;
        }
        getText() {
          return this.text;
        }
        getAuthor() {
          return this.author;
        }
      };
    }
  });

  // src/model/Repository.ts
  var Repository;
  var init_Repository = __esm({
    "src/model/Repository.ts"() {
      "use strict";
      init_Product();
      init_Comment();
      Repository = class {
        constructor() {
          this.products = [];
          this.initializeSampleData();
        }
        initializeSampleData() {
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
        getProducts() {
          return this.products;
        }
        addProduct(product) {
          const lastProduct = this.products[this.products.length - 1];
          product.setId(lastProduct.getId() + 1);
          this.products.push(product);
        }
      };
    }
  });

  // src/observable/Observable.ts
  var Observable;
  var init_Observable = __esm({
    "src/observable/Observable.ts"() {
      "use strict";
      Observable = class {
        constructor(initialValue) {
          this.subscribers = [];
          this.value = initialValue;
        }
        get() {
          return this.value;
        }
        set(newValue) {
          if (this.value !== newValue) {
            this.value = newValue;
            this.notify();
          }
        }
        subscribe(subscriber) {
          this.subscribers.push(subscriber);
          subscriber(this.value);
          return () => {
            const index = this.subscribers.indexOf(subscriber);
            if (index > -1) {
              this.subscribers.splice(index, 1);
            }
          };
        }
        notify() {
          for (const subscriber of this.subscribers) {
            subscriber(this.value);
          }
        }
      };
    }
  });

  // src/observable/ObservableArray.ts
  var ObservableArray;
  var init_ObservableArray = __esm({
    "src/observable/ObservableArray.ts"() {
      "use strict";
      ObservableArray = class {
        constructor(initialItems = []) {
          this.items = [];
          this.subscribers = [];
          this.items = [...initialItems];
        }
        getAll() {
          return [...this.items];
        }
        get(index) {
          return this.items[index];
        }
        push(item) {
          this.items.push(item);
          this.notify();
        }
        remove(index) {
          if (index > -1 && index < this.items.length) {
            this.items.splice(index, 1);
            this.notify();
          }
        }
        clear() {
          this.items = [];
          this.notify();
        }
        setAll(items) {
          this.items = [...items];
          this.notify();
        }
        get length() {
          return this.items.length;
        }
        subscribe(subscriber) {
          this.subscribers.push(subscriber);
          subscriber(this.getAll());
          return () => {
            const index = this.subscribers.indexOf(subscriber);
            if (index > -1) {
              this.subscribers.splice(index, 1);
            }
          };
        }
        notify() {
          const currentItems = this.getAll();
          for (const subscriber of this.subscribers) {
            subscriber(currentItems);
          }
        }
      };
    }
  });

  // src/observable/index.ts
  var init_observable = __esm({
    "src/observable/index.ts"() {
      "use strict";
      init_Observable();
      init_ObservableArray();
    }
  });

  // src/viewmodel/ProductViewModel.ts
  var ProductViewModel;
  var init_ProductViewModel = __esm({
    "src/viewmodel/ProductViewModel.ts"() {
      "use strict";
      init_observable();
      init_Product();
      ProductViewModel = class {
        constructor(repository) {
          this.repository = repository;
          this.products = new ObservableArray();
          this.newProductName = new Observable("");
          this.newProductDescription = new Observable("");
          this.newProductPrice = new Observable("");
          this.loadProducts();
        }
        // Transform Model objects to DTOs
        toProductDTO(product) {
          const comments = product.getComments().map((comment) => ({
            author: comment.getAuthor(),
            text: comment.getText()
          }));
          return {
            id: product.getId(),
            name: product.getName(),
            description: product.getDescription(),
            formattedPrice: `$${product.getPrice().toFixed(2)}`,
            comments
          };
        }
        loadProducts() {
          const allProducts = this.repository.getProducts();
          const productDTOs = allProducts.map((p) => this.toProductDTO(p));
          this.products.setAll(productDTOs);
        }
        clearForm() {
          this.newProductName.set("");
          this.newProductDescription.set("");
          this.newProductPrice.set("");
        }
        createProduct() {
          const name = this.newProductName.get();
          const description = this.newProductDescription.get();
          const priceStr = this.newProductPrice.get();
          if (!name.trim() || !description.trim() || !priceStr.trim()) {
            alert("Please fill in all fields");
            return;
          }
          const price = parseFloat(priceStr);
          if (isNaN(price) || price <= 0) {
            alert("Please enter a valid price");
            return;
          }
          const newProduct = new Product(name, description, price);
          this.repository.addProduct(newProduct);
          const productDTO = this.toProductDTO(newProduct);
          this.products.push(productDTO);
          this.clearForm();
        }
      };
    }
  });

  // src/view/DataBinder.ts
  var DataBinder;
  var init_DataBinder = __esm({
    "src/view/DataBinder.ts"() {
      "use strict";
      DataBinder = class {
        constructor(viewModel) {
          this.viewModel = viewModel;
        }
        bindInput(inputElement, property) {
          const observable = this.viewModel[property];
          inputElement.addEventListener("input", () => {
            observable.set(inputElement.value);
          });
          observable.subscribe((newValue) => {
            if (inputElement.value !== newValue) {
              inputElement.value = newValue;
            }
          });
        }
        bindList(containerElement, property, renderItem) {
          const observableArray = this.viewModel[property];
          observableArray.subscribe((items) => {
            containerElement.innerHTML = "";
            if (items && items.length > 0) {
              items.forEach((item) => {
                const element = renderItem(item);
                containerElement.appendChild(element);
              });
            }
          });
        }
        bindClick(buttonElement, methodName) {
          buttonElement.addEventListener("click", (event) => {
            event.preventDefault();
            const method = this.viewModel[methodName];
            method.call(this.viewModel);
          });
        }
      };
    }
  });

  // src/view/ProductView.ts
  var ProductView;
  var init_ProductView = __esm({
    "src/view/ProductView.ts"() {
      "use strict";
      init_DataBinder();
      ProductView = class {
        constructor(viewModel) {
          this.viewModel = viewModel;
          this.binder = new DataBinder(viewModel);
          this.productNameInput = document.getElementById("productName");
          this.productDescriptionInput = document.getElementById("productDescription");
          this.productPriceInput = document.getElementById("productPrice");
          this.createButton = document.getElementById("createButton");
          this.productListContainer = document.getElementById("productList");
          this.setupBindings();
        }
        setupBindings() {
          this.binder.bindInput(this.productNameInput, "newProductName");
          this.binder.bindInput(this.productDescriptionInput, "newProductDescription");
          this.binder.bindInput(this.productPriceInput, "newProductPrice");
          this.binder.bindClick(this.createButton, "createProduct");
          this.binder.bindList(
            this.productListContainer,
            "products",
            (product) => this.renderProduct(product)
          );
        }
        renderProduct(product) {
          const div = document.createElement("div");
          div.className = "product-card";
          let commentsHtml = "";
          if (product.comments && product.comments.length > 0) {
            commentsHtml = '<div class="product-comments"><strong>Reviews:</strong>';
            product.comments.forEach((comment) => {
              commentsHtml += `<div class="comment">- ${comment.author}: "${comment.text}"</div>`;
            });
            commentsHtml += "</div>";
          }
          div.innerHTML = `
            <h3 class="product-name">${product.name}</h3>
            <div class="product-price">${product.formattedPrice}</div>
            <div class="product-description">${product.description}</div>
            ${commentsHtml}
        `;
          return div;
        }
      };
    }
  });

  // src/app.ts
  var require_app = __commonJS({
    "src/app.ts"() {
      init_Repository();
      init_ProductViewModel();
      init_ProductView();
      document.addEventListener("DOMContentLoaded", () => {
        const repository = new Repository();
        const viewModel = new ProductViewModel(repository);
        const view = new ProductView(viewModel);
      });
    }
  });
  require_app();
})();
