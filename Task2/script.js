const products = [
    { id: 101, name: "iPhone 16", category: "Mobile", price: 85000 },
    { id: 102, name: "Samsung S24", category: "Mobile", price: 72000 },
    { id: 103, name: "Dell Inspiron", category: "Laptop", price: 65000 },
    { id: 104, name: "HP Pavilion", category: "Laptop", price: 58000 },
    { id: 105, name: "Boat Rockerz", category: "Headphones", price: 2500 },
    { id: 106, name: "Sony WH-CH520", category: "Headphones", price: 4500 },
    { id: 107, name: "Apple Watch", category: "Watch", price: 42000 },
    { id: 108, name: "Noise ColorFit", category: "Watch", price: 3500 },
    { id: 109, name: "OnePlus Nord", category: "Mobile", price: 30000 },
    { id: 110, name: "Lenovo ThinkPad", category: "Laptop", price: 78000 }
];

const productList = document.getElementById("productList");
const search = document.getElementById("search");
const category = document.getElementById("category");
const sort = document.getElementById("sort");

function displayProducts(data) {

    productList.innerHTML = "";

    data.forEach(product => {

        productList.innerHTML += `
        <div class="card">
            <h3>${product.name}</h3>
            <p><b>ID:</b> ${product.id}</p>
            <p><b>Category:</b> ${product.category}</p>
            <p><b>Price:</b> ₹${product.price}</p>
        </div>
        `;
    });
}

displayProducts(products);

// Search using filter()
search.addEventListener("keyup", function () {

    const text = this.value.toLowerCase();

    const result = products.filter(product =>
        product.name.toLowerCase().includes(text)
    );

    displayProducts(result);
});

// Filter Category using filter()
category.addEventListener("change", function () {

    if (this.value === "All") {
        displayProducts(products);
        return;
    }

    const result = products.filter(product =>
        product.category === this.value
    );

    displayProducts(result);
});

// Sort using sort()
sort.addEventListener("change", function () {

    let sorted = [...products];

    if (this.value === "asc") {
        sorted.sort((a, b) => a.price - b.price);
    }

    if (this.value === "desc") {
        sorted.sort((a, b) => b.price - a.price);
    }

    displayProducts(sorted);
});

// map()
const productNames = products.map(product => product.name);
console.log(productNames);

// find()
const singleProduct = products.find(product => product.id === 105);
console.log(singleProduct);