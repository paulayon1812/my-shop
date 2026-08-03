let cart = [];


function addToCart(name, price) {

    let existingProduct = cart.find(function(product) {
        return product.name === name;
    });

    if (existingProduct) {
        existingProduct.quantity++;
    } else {
        cart.push({
            name: name,
            price: price,
            quantity: 1
        });
    }

    showCart();
}


function increaseQuantity(index) {

    cart[index].quantity++;

    showCart();
}


function decreaseQuantity(index) {

    cart[index].quantity--;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    showCart();
}


function removeProduct(index) {

    cart.splice(index, 1);

    showCart();
}


function showCart() {

    const cartItems = document.getElementById("cart-items");
    const totalPrice = document.getElementById("total-price");

    cartItems.innerHTML = "";

    let total = 0;

    if (cart.length === 0) {

        cartItems.innerHTML = "<p>No products added.</p >";

    } else {

        cart.forEach(function(product, index) {

            total += product.price * product.quantity;

            const item = document.createElement("div");

            item.className = "cart-item";

            item.innerHTML = `
                <div>
                    <strong>${product.name}</strong>
                    <br>
                    ৳${product.price} × ${product.quantity}
                </div>

                <div class="quantity">

                    <button onclick="decreaseQuantity(${index})">
                        −
                    </button>

                    <strong>${product.quantity}</strong>

                    <button onclick="increaseQuantity(${index})">
                        +
                    </button>

                </div>

                <button
                    class="remove"
                    onclick="removeProduct(${index})">
                    Remove
                </button>
            `;

            cartItems.appendChild(item);
        });
    }

    totalPrice.textContent = total;
}


function searchProducts() {

    const searchText =
        document.getElementById("search").value.toLowerCase();

    const products =
        document.querySelectorAll(".product");

    products.forEach(function(product) {

        const name =
            product.querySelector("h2").textContent.toLowerCase();

        if (name.includes(searchText)) {
            product.style.display = "block";
        } else {
            product.style.display = "none";
        }
    });
}


function showCheckout() {

    if (cart.length === 0) {
        alert("Please add a product to cart first.");
        return;
    }

    const checkout =
        document.getElementById("checkout");

    checkout.style.display = "block";

    checkout.scrollIntoView({
        behavior: "smooth"
    });
}


function placeOrder() {

    const name =
        document.getElementById("customer-name").value;

    const phone =
        document.getElementById("customer-phone").value;

    const address =
        document.getElementById("customer-address").value;

    const message =
        document.getElementById("order-message");


    if (name === "" || phone === "" || address === "") {

        message.textContent =
            "⚠️ Please fill in all information.";

        return;
    }


    message.textContent =
        "✅ Order received! Thank you, " + name + "!";

}function filterCategory(category) {

    const products = document.querySelectorAll(".product");

    products.forEach(function(product) {

        const productCategory =
            product.getAttribute("data-category");

        if (category === "all" ||
            productCategory === category) {

            product.style.display = "block";

        } else {

            product.style.display = "none";

        }

    });

    document.getElementById("products").scrollIntoView({
        behavior: "smooth"
    });
}