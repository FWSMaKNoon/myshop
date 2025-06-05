const productContainer=document.querySelector('.section-product .row');
const productContext=document.querySelectorAll('.section__home-2-product .product-list');


if(productContainer){
    displayProducts();
}else if(productContext.length > 0){
    Products();
}
else{
    console.log("ERORR");
    
}

function displayProducts(){
    products.slice(0,10).forEach(product=>{
        const productCard=document.createElement('div');
        productCard.classList.add(...'col l-2-4 m-3 c-6'.split(' '));
        const numericPrice = Number(product.price.replace("đ", "").replace(/,/g, ""));
        const formattedPrice = numericPrice.toLocaleString('vi-VN') + "đ";
        productCard.innerHTML=`
            <a href="./detail.html"class="section-product-item">
                <div class="section-product-item__img" style="background-image: url(${product.colors[0].mainImage})"></div>
                <div class="section-product-item__info">
                    <div class="section-product-item__name">${product.title}</div>
                    <div class="section-product-item__price">
                        <span class="section-product-item__price-curent">${formattedPrice}</span>
                        <span class="section-product-item__price-old">${formattedPrice}</span>
                    </div>
                </div>
            </a>
        `;
        productContainer.appendChild(productCard);
        // Gán sự kiện click cho đúng phần tử ảnh vừa tạo (trong productCard)
        const imgBox = productCard.querySelector('.section-product-item__img');
        imgBox.addEventListener('click', () => {
            sessionStorage.setItem('selectedProduct', JSON.stringify(product));
            window.location.href = "detail.html";
        });
    })
}

window.addEventListener('DOMContentLoaded',()=>{
    function Products(){
    productContext.forEach(context => {
        products.slice(0, 8).forEach(product => {
            const productItem = document.createElement('div');
            productItem.classList.add(...'col l-3 m-3 c-6'.split(' '));
            const numericPrice = Number(product.price.replace("đ", "").replace(/,/g, ""));
            const formattedPrice = numericPrice.toLocaleString('vi-VN') + "đ";
            productItem.innerHTML = `
                <a href="./detail.html" class="section-product-item">
                    <div class="section-product-item__img" style="background-image: url(${product.colors[0].mainImage})"></div>
                    <div class="section-product-item__info">
                        <div class="section-product-item__name">${product.title}</div>
                        <div class="section-product-item__price">
                            <span class="section-product-item__price-curent">${formattedPrice}</span>
                            <span class="section-product-item__price-old">${formattedPrice}</span>
                        </div>
                    </div>
                </a>
            `;
            context.appendChild(productItem);

            const imgBox = productItem.querySelector('.section-product-item__img');
            imgBox.addEventListener('click', () => {
                sessionStorage.setItem('selectedProduct', JSON.stringify(product));
                window.location.href = "detail.html";
            });
        });
    });
}
Products();
})




/*Open Menu Mobile*/
const btnMenu = document.getElementById('js-btn-menu');
const menuShow = document.getElementById('js-menu-mobile-tablet');
const menuContainer = document.querySelector('.js-container');

function openMenu(){
    menuShow.classList.add('open-menu');
}

function closeMenu(){
    menuShow.classList.remove('open-menu')
}

btnMenu.addEventListener('click',()=>{
    openMenu();
})

menuShow.addEventListener('click',()=>{
    closeMenu();
})

menuContainer.addEventListener('click',()=>{
    event.stopPropagation();
})







