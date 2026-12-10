const products = [
    {
        name: "Chocolate",
        image: "images/chocolate.webp",
        description: "Creamy Greek yogurt with a rich chocolate flavor.",
        price: 15
    },
    {
        name: "Coconut",
        image: "images/coconut.webp",
        description: "Smooth Greek yogurt with a sweet, tropical coconut taste.",
        price: 15
    },
    {
        name: "Greek Honey",
        image: "images/greekhoney.webp",
        description: "Tangy Greek yogurt paired with the gentle sweetness of honey.",
        price: 17
    },
    {
        name: "Peanut Butter",
        image: "images/peanutbutter.webp",
        description: "Creamy Greek yogurt with a roasted peanut butter flavor.",
        price: 17
    }
];

const productList = document.querySelector("#product-list");

function createProductCard(product) {
    const card = document.createElement("article");
    card.className = "product-card";

    const image = document.createElement("img");
    image.className = "product-card-image";
    image.src = product.image;
    image.alt = `${product.name} Greek yogurt`;
    image.loading = "lazy";

    const content = document.createElement("div");
    content.className = "product-card-content";

    const heading = document.createElement("h3");
    heading.textContent = product.name;

    const description = document.createElement("p");
    description.className = "product-card-description";
    description.textContent = product.description;

    const priceLine = document.createElement("p");
    priceLine.className = "product-card-price";

    const priceLabel = document.createElement("span");
    priceLabel.textContent = `Price`;

    const price = document.createElement("strong");
    price.textContent = `Bs. ${product.price}`;

    priceLine.append(priceLabel, price);
    content.append(heading, description, priceLine);
    card.append(image, content);

    return card;
}

function renderProducts(productsToRender) {
    if (productsToRender.length === 0) {
        const emptyMessage = document.createElement("p");
        emptyMessage.className = "product-empty";
        emptyMessage.textContent = `No yogurt flavors are available right now.`;
        productList.replaceChildren(emptyMessage);
        return;
    }

    const productCards = productsToRender.map((product) => createProductCard(product));
    productList.replaceChildren(...productCards);
}

renderProducts(products);
