const foods = [
    {name: "Chicken", price: 500},
    {name: "Chips", price: 200},
    {name: "Pizza", price: 800},
    {name: "Burger", price: 350}
];

let cart = [];

const foodList = document.getElementById("food-list");

foods.forEach(food => {
    foodList.innerHTML += `
        <div class="food">
            <h3>${food.name}</h3>
            <p>KSh ${food.price}</p>
            <button onclick="addToCart('${food.name}')">
                Add to Cart
            </button>
        </div>
    `;
});

function addToCart(name) {
    let food = foods.find(item => item.name === name);
    cart.push(food);
    displayCart();
}

function displayCart() {
    let items = document.getElementById("cart-items");
    let total = 0;

    items.innerHTML = "";

    cart.forEach((food, index) => {
        total += food.price;

        items.innerHTML += `
            <p>
                ${food.name} - KSh ${food.price}
                <button onclick="removeItem(${index})">
                    Remove
                </button>
            </p>
        `;
    });

    document.getElementById("total").innerText = total;
}

function removeItem(index) {
    cart.splice(index, 1);
    displayCart();
}
function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
    } else {
        document.getElementById("checkout-form").style.display = "block";
        document.getElementById("checkout-form").scrollIntoView();
    }
}

function placeOrder(event) {
    event.preventDefault();

    let name = document.getElementById("customerName").value;
    let phone = document.getElementById("phone").value;
    let location = document.getElementById("location").value;

    let total = cart.reduce((sum, food) => sum + food.price, 0);

    alert(
        "Order placed successfully!\n" +
        "Customer: " + name + "\n" +
        "Phone: " + phone + "\n" +
        "Location: " + location + "\n" +
        "Total: KSh " + total
    );

    cart = [];
    displayCart();

    document.querySelector("form").reset();
    document.getElementById("checkout-form").style.display = "none";
}