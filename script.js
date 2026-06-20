
const itemAmount = document.getElementById("itom-amount");
const discountAmount = document.getElementById("discount-amount");
const totalAmount = document.getElementById("total-amount");

function updateTotals() {
    let subtotal = 0;
    let totalItems = 0;

    const items = document.querySelectorAll(".itom-box");

    items.forEach((item) => {
        const price = parseFloat(
            item.querySelector("small").textContent.replace("$", "")
        );

        const quantity = parseInt(
            item.querySelector("span").textContent
        );

        subtotal += price * quantity;
        totalItems += quantity;
    });

    const discount = totalItems * 10;
    const total = subtotal - discount;

    itemAmount.textContent = `$${subtotal.toFixed(2)}`;
    discountAmount.textContent = `$${discount.toFixed(2)}`;
    totalAmount.textContent = `$${total.toFixed(2)}`;
}

document.querySelectorAll(".itom-box").forEach((item) => {
    const buttons = item.querySelectorAll(".btn");

    const decrementBtn = buttons[0];
    const incrementBtn = buttons[1];
    const quantitySpan = item.querySelector("span");
    const removeBtn = item.querySelector(".remove-box");

    // Increment quantity
    incrementBtn.addEventListener("click", () => {
        let quantity = parseInt(quantitySpan.textContent);
        quantity++;
        quantitySpan.textContent = quantity;
        updateTotals();
    });

    // Decrement quantity
    decrementBtn.addEventListener("click", () => {
        let quantity = parseInt(quantitySpan.textContent);
        if (quantity > 1) {
            quantity--;
            quantitySpan.textContent = quantity;
            updateTotals();
        }
    });

    // Remove item
    removeBtn.addEventListener("click", () => {
        item.remove();
        updateTotals();
    });
});

updateTotals();


