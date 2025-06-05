document.addEventListener('DOMContentLoaded', () => {
    const isCart = document.querySelector('.header__hotline-cart');
    if (isCart) {
        displayCartHeader();
    } else {
        console.log("ERORR");
    }
});

function displayCartHeader() {
    const setNumberCart = document.querySelector('.quantity_cart');
    const cart = JSON.parse(sessionStorage.getItem('cart')) || [];
    const cartItemsContainer = document.querySelector(".header__cart-list");
    const grandTotalEl = document.querySelector('.header__cart-foot-total-sum');


    cartItemsContainer.innerHTML = "";
    if (cart.length === 0) {
        grandTotalEl.textContent = "0đ";
        setNumberCart.innerHTML = `
                <a href="./cart.html"class="header__hotline-quantity-desk header__hotline-title">(${cart.length}) Sản phẩm</a>
                <div class="header__hotline-text">Giỏ hàng</div>
             `;
        return;
    }
    let subTotalHeader = 0;
    cart.forEach((item, index) => {
        const itemPrice = parseFloat(item.price.replace("đ", "").replace(/,/g, ""));
        const itemTotal = itemPrice * item.quantity;
        subTotalHeader += itemTotal;
        const numericPrice = Number(item.price.replace("đ", "").replace(/,/g, ""));
        const formattedPrice = numericPrice.toLocaleString('vi-VN') + "đ";
        const cartItem = document.createElement('li');
        cartItem.classList.add('header__cart-item');
        cartItem.innerHTML = `
                <div class="header__cart-detail">
                    <a href="./shop.html"class="header__cart-img-link" href=""><img class="header__cart-img" src="${item.mainImage}" alt=""></a>
                    <div class="header__cart-info">
                        <a href="./shop.html" class="header__cart-info-link">${item.title}</a>
                        <div class="header__cart-info-price">${formattedPrice}</div>
                        <div class="header__cart-info-quantity">
                           <p>SL:</p> <input data-index="${index}" value="${item.quantity}" type="number"  class="input__quantity">
                        </div>
                    </div>
                    <div class="header__cart-close">
                        <button data-index="${index}" class="header__cart-close-link">
                            <i class="header__cart-close-icon fa-solid fa-xmark"></i>
                        </button>
                    </div>
                </div>
            `;

        setNumberCart.innerHTML = `
                <a href="./cart.html"class="header__hotline-quantity-desk header__hotline-title">(${cart.length}) Sản phẩm</a>
                <div class="header__hotline-text">Giỏ hàng</div>
             `;
        cartItemsContainer.appendChild(cartItem);
    });

    grandTotalEl.textContent = `${subTotalHeader.toLocaleString('vi-VN')}đ`;

    removeCartItem();
    updateCartQuantity();

}
function removeCartItem() {
    document.querySelectorAll('.header__cart-close-link').forEach(button => {
        button.addEventListener('click', () => {
            let cart = JSON.parse(sessionStorage.getItem('cart')) || [];
            const index = button.getAttribute('data-index')
            cart.splice(index, 1);
            sessionStorage.setItem('cart', JSON.stringify(cart));
            displayCartHeader();
        })
    })
}

function updateCartQuantity() {
    document.querySelectorAll('.header__cart-close input[type="number"]').forEach(input => {
        input.addEventListener('change', () => {
            let cart = JSON.parse(sessionStorage.getItem('cart')) || [];
            const index = input.getAttribute('data-index');
            let newQuantity = parseInt(input.value);

            if (isNaN(newQuantity) || newQuantity < 1) {
                newQuantity = 1;
                input.value = 1; // reset về 1 nếu nhập sai
            }

            cart[index].quantity = newQuantity;
            sessionStorage.setItem('cart', JSON.stringify(cart));
            displayCartHeader();
        });
    });
}

document.addEventListener('cartUpdated', () => {
    displayCartHeader();
});