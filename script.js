/* Flowers & Products page javascript - Angel */
const products = [
    {
        name: "The Red Barn Bouquet",
        category: "flowers",
        price: "$69.99",
        description: "Classic red roses and seasonal blooms arranged in a rustic vase.",
        image: "images/red-barn-bouquet.jpg"
    },
    {
        name: "Passion Bouquet",
        category: "flowers",
        price: "$69.99",
        description: "Vibrant mix of roses, lilies, and greenery.",
        image: "images/passion-bouquet.jpg"
    },
    {
        name: "Good Vibes Bouquet",
        category: "flowers",
        price: "$69.99",
        description: "Bright and cheerful flowers to brighten the day.",
        image: "images/good-vibes.jpg"
    },
    {
        name: "Dino's Pick",
        category: "flowers",
        price: "$69.99",
        description: "A colorful favorite arrangement.",
        image: "images/dinos-pick.jpg"
    },
    {
        name: "Bruno's Pick",
        category: "flowers",
        price: "$79.99",
        description: "Our special selection of the freshest blooms.",
        image: "images/brunos-pick.jpg"
    },
    {
        name: "Lullaby Bouquet",
        category: "flowers",
        price: "$79.99",
        description: "Soft and calming flower arrangement.",
        image: "images/lullaby-bouquet.jpg"
    },
    {
        name: "Vintage China Set",
        category: "merchandise",
        price: "$45.00",
        description: "Delicate antique china pieces.",
        image: "images/vintage-china.jpg"
    },
    {
        name: "Ornate Jewelry Box",
        category: "merchandise",
        price: "$30.00",
        description: "Beautiful retro jewelry box.",
        image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=400&q=80"
    },
    {
        name: "Rustic Wooden Shelf",
        category: "merchandise",
        price: "$80.00",
        description: "Vintage wooden shelf for extra character.",
        image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=400&q=80"
    }
];

const productGrid = document.getElementById("productGrid");
const filterButtons = document.querySelectorAll(".filter-btn");

function displayProducts(category) {
    productGrid.innerHTML = "";

    const filtered = category === "all"
        ? products
        : products.filter(p => p.category === category);

    filtered.forEach(product => {
        const card = document.createElement("div");
        card.className = "product-card";
        card.innerHTML = `
            <a href="ordering.html">
                <img src="${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p>${product.description}</p>
                <div class="price">${product.price}</div>
            </a>
        `;
        productGrid.appendChild(card);
    });
}

displayProducts("all");

filterButtons.forEach(button => {
    button.addEventListener("click", function() {
        filterButtons.forEach(btn => btn.classList.remove("active"));
        this.classList.add("active");
        displayProducts(this.getAttribute("data-category"));
    });
});
