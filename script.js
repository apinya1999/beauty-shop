# Beauty Shop

เว็บไซต์ร้านค้าเครื่องสำอาง

## สมาชิก
สมาชิกคนที่ 1 - ออกแบบ HTML และ CSS
wichchudacuseng2-ai - พัฒนาระบบ JavaScript


## ฟังก์ชัน
แสดงสินค้าเครื่องสำอาง
ค้นหาสินค้า
แสดงราคาสินค้า


## วิธีใช้งาน
เปิดไฟล์ index.html ผ่านเว็บเบราว์เซอร์
let products = [
    {
        name: "ลิปสติก",
        price: 159,
        image: "https://placehold.co/200x150/ffe4ec/d94f83?text=Lipstick"
    },
    {
        name: "บลัชออน",
        price: 129,
        image: "https://placehold.co/200x150/ffe4ec/d94f83?text=Blush"
    },
    {
        name: "รองพื้น",
        price: 299,
        image: "https://placehold.co/200x150/ffe4ec/d94f83?text=Foundation"
    },
    {
        name: "มาสคาร่า",
        price: 189,
        image: "https://placehold.co/200x150/ffe4ec/d94f83?text=Mascara"
    },
    {
        name: "แป้งพัฟ",
        price: 199,
        image: "https://placehold.co/200x150/ffe4ec/d94f83?text=Powder"
    },
    {
        name: "อายแชโดว์",
        price: 249,
        image: "https://placehold.co/200x150/ffe4ec/d94f83?text=Eyeshadow"
    },
    {
        name: "ครีมกันแดด",
        price: 259,
        image: "https://placehold.co/200x150/ffe4ec/d94f83?text=Sunscreen"
    },
    {
        name: "โฟมล้างหน้า",
        price: 119,
        image: "https://placehold.co/200x150/ffe4ec/d94f83?text=Cleanser"
    },
    {
        name: "น้ำหอม",
        price: 399,
        image: "https://placehold.co/200x150/ffe4ec/d94f83?text=Perfume"
    },
    {
        name: "ลิปกลอส",
        price: 149,
        image: "https://placehold.co/200x150/ffe4ec/d94f83?text=Lip+Gloss"
    }
];

function showProducts(list) {
    let productList = document.getElementById("productList");
    productList.innerHTML = "";

    if (list.length === 0) {
        productList.innerHTML = "<p>ไม่พบสินค้าที่ค้นหา</p>";
        return;
    }

    list.forEach(function(product) {
        productList.innerHTML += `
            <div class="product">
                <img src="${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p class="price">${product.price} บาท</p>
            </div>
        `;
    });
}

function searchProduct() {
    let keyword = document.getElementById("searchInput").value;
    let result = products.filter(function(product) {
        return product.name.includes(keyword.trim());
    });
    showProducts(result);
}

showProducts(products);
placehold.co
