
const products = [
    {
        id: 1,
        name: "Golden Necklace",
        category: "Gold",
        type: "Necklaces",
        purity: "22K",
        price: 4999,
        image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600"
    },
    {
        id: 2,
        name: "Diamond Ring",
        category: "Gold",
        type: "Rings",
        purity: "18K",
        price: 2999,
        image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600"
    },
    {
        id: 3,
        name: "Gold Earrings",
        category: "Gold",
        type: "Earrings",
        purity: "22K",
        price: 3999,
        image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600"
    },
    {
        id: 4,
        name: "Silver Bracelet",
        category: "Silver",
        type: "Bracelets",
        purity: "925 Sterling Silver",
        price: 1499,
        image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600"
    },
    {
        id: 5,
        name: "Silver Necklace",
        category: "Silver",
        type: "Necklaces",
        purity: "925 Sterling Silver",
        price: 2499,
        image: "https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=600"
    },
    {
        id: 6,
        name: "Silver Ring",
        category: "Silver",
        type: "Rings",
        purity: "925 Sterling Silver",
        price: 999,
        image: "https://images.unsplash.com/photo-1603561596112-db1d9e0c8a1c?w=600"
    }
];

let cart = [];

const productList = document.getElementById("product-list");

function displayProducts(filter = "All") {
    productList.innerHTML = "";

    const filteredProducts = products.filter(product =>
        filter === "All" ||
        product.category === filter ||
        product.type === filter
    );

    if (filteredProducts.length === 0) {
        productList.innerHTML = "<p>No products available in this collection.</p>";
        return;
    }

    filteredProducts.forEach(product => {
        productList.innerHTML += `
            <div class="product-card">
                <img src="${product.image}" alt="${product.name}">
                <div class="product-info">
                    <h3>${product.name}</h3>
                    <p>${product.purity}</p>
                    <p class="price">₹${product.price.toLocaleString("en-IN")}</p>
                    <button onclick="addToCart(${product.id})">
                        Add to Cart
                    </button>
                </div>
            </div>
        `;
    });
}

function addToCart(id) {
    const product = products.find(item => item.id === id);
    cart.push(product);
    updateCart();
}

function updateCart() {
    document.getElementById("cart-count").innerText = cart.length;

    let total = 0;
    let cartHTML = "";

    cart.forEach((item, index) => {
        total += item.price;

        cartHTML += `
            <p>
                ${item.name} - ₹${item.price.toLocaleString("en-IN")}
                <button onclick="removeItem(${index})">Remove</button>
            </p>
        `;
    });

    document.getElementById("cart-items").innerHTML =
        cart.length ? cartHTML : "Your cart is empty.";

    document.getElementById("cart-total").innerText =
        total.toLocaleString("en-IN");
}

function removeItem(index) {
    cart.splice(index, 1);
    updateCart();
}

function showCart() {
    document.getElementById("cart-section")
        .scrollIntoView({ behavior: "smooth" });
}

function checkout() {
    if (cart.length === 0) {
        alert("Your shopping cart is empty!");
        return;
    }

    alert("Thank you for shopping at Kajal Jewellers!");
}

displayProducts();
