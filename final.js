let api = "https://fakestoreapi.com/products";

let allProducts = [];
let filteredProducts = [];

let productsContainer = document.getElementById("products");
let loading = document.getElementById("loading");
let error = document.getElementById("error");

let searchInput = document.getElementById("search");
let categorySelect = document.getElementById("category");
let sortSelect = document.getElementById("sort");


// Fetch API
fetch(api)

.then((response)=>{
    return response.json();
})

.then((data)=>{

    loading.style.display = "none";

    allProducts = data;
    filteredProducts = data;

    displayProducts(data);
    loadCategories(data);

})

.catch((err)=>{

    loading.style.display = "none";

    error.innerText = "Failed to load data";

    console.log(err);

});


// Display Products
function displayProducts(data){

    productsContainer.innerHTML = "";

    data.forEach((product)=>{

        let card = document.createElement("div");

        card.className = "card";

        card.innerHTML = `

            <img src="${product.image}">

            <h3>
                ${product.title.slice(0,50)}
            </h3>

            <p>
                ${product.description.slice(0,60)}...
            </p>

            <div class="price">
                $${product.price}
            </div>

            <div class="btns">

                <button onclick="viewMore(${product.id})">
                    View More
                </button>

                <button onclick="addToCart(${product.id})">
                    Add Cart
                </button>

            </div>

        `;
        productsContainer.append(card);
    });

}


// View More
function viewMore(id){

    let item = allProducts.find((product)=>{
        return product.id === id;
    });

    alert(
`
Title : ${item.title}

Category : ${item.category}

Price : $${item.price}

Description :${item.description}
`
    );

}

// Search Functionality
searchInput.addEventListener("input", ()=>{

    let value = searchInput.value.toLowerCase();

    filteredProducts = allProducts.filter((product)=>{

    return product.title.toLowerCase().includes(value);

    });

    applyFilters();

});


// Load Categories
function loadCategories(data){

    let categories = [...new Set(data.map((product)=>{
        return product.category;
    }))];

    categories.forEach((cat)=>{

        let option = document.createElement("option");

        option.value = cat;
        option.innerText = cat;

        categorySelect.append(option);

    });

}


// Filters
categorySelect.addEventListener("change", applyFilters);
sortSelect.addEventListener("change", applyFilters);


function applyFilters(){

    let temp = [...filteredProducts];

    let category = categorySelect.value;

    if(category !== "all"){

        temp = temp.filter((product)=>{
            return product.category === category;
        });

    }

    let sort = sortSelect.value;

    if(sort === "low"){

        temp.sort((a,b)=>{
            return a.price - b.price;
        });

    }

    else if(sort === "high"){

        temp.sort((a,b)=>{
            return b.price - a.price;
        });

    }

    displayProducts(temp);

}


// Add To Cart
function addToCart(id){

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let item = allProducts.find((product)=>{
        return product.id === id;
    });

    cart.push(item);

    localStorage.setItem("cart",JSON.stringify(cart));

    updateCart();

    alert("Product Added To Cart");

}


// Update Cart Count
function updateCart(){

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    document.getElementById("cartCount").innerText = cart.length;

}

updateCart();