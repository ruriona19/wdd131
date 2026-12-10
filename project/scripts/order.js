const orderForm = document.querySelector("#order-form");
const orderMessage = document.querySelector("#order-message");

orderForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const savedCount = localStorage.getItem("yogurtOrderCount");
    let orderCount = 0;

    if (savedCount !== null) {
        orderCount = Number(savedCount);
    }

    orderCount = orderCount + 1;

    localStorage.setItem("yogurtOrderCount", String(orderCount));

    const customerName = document.querySelector("#customer-name").value;
    const flavor = document.querySelector("#flavor").value;
    const quantity = document.querySelector("#quantity").value;

    orderMessage.textContent = `Thank you, ${customerName}! Your order of ${quantity} ${flavor} yogurt has been received. Orders made in this browser: ${orderCount}.`;

    orderMessage.hidden = false;
    orderForm.hidden = true;
});