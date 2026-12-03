let createBtn = document.querySelector("#create")
let formDiv = document.querySelector(".form")
let closeBtn = document.querySelector("#close")
let form = document.querySelector("form") 
let productDiv = document.querySelector(".products") 

// let productsArr = []
let productsArr = JSON.parse(localStorage.getItem('products')) || []

let updateIndex = null;

let ui = () => {
    productDiv.innerHTML = ""
    productsArr.forEach((elem, index) => {
         productDiv.innerHTML += ` <div class="product-card">
            <div class="img">
                <img src="${elem.image}" alt="">
            </div>

            <div class="text">
                <h3>${elem.productName}</h3>
                <p>${elem.description}</p>
                <p>${elem.price}</p>
            </div>

            <div class="btns">
                <button onclick ="updateProduct('${elem.productName}')" id="update">Update</button>
                <button onclick = "deleteProduct(${index})" id="delete">Delete</button>
            </div>

        </div>`
    })
}

ui()

form.addEventListener("submit", (e) => {
    e.preventDefault();

    let productName = e.target[0].value;
    let description = e.target[1].value;
    let price = e.target[2].value;
    let image = e.target[3].value;

    if(productName.trim() === "" || description.trim() === "" || price.trim() === "" || image.trim() === ""){
        alert("Please Fill all the field")
        return
    }

    let obj = {
        productName,
        description,
        price,
        image
    }

    if(updateIndex !== null){
        productsArr[updateIndex] = obj
        updateIndex = null
        localStorage.setItem('products', JSON.stringify(productsArr))
    } else {
        productsArr.push(obj)
        localStorage.setItem('products', JSON.stringify(productsArr))
    }

    ui()
    
    form.reset()
    
    formDiv.style.display = "none"
})

let updateProduct = (name) => {
    formDiv.style.display = "flex"
    let product = productsArr.find((elem) => elem.productName === name)
    updateIndex = productsArr.findIndex((elem) => elem.productName === name)

    form[0].value = product.productName
    form[1].value = product.description
    form[2].value = product.price
    form[3].value = product.image
}

let deleteProduct = (index) => {
    productsArr.splice(index, 1);
    localStorage.setItem('products', JSON.stringify(productsArr))
    ui()
}

createBtn.addEventListener("click", () => {
    formDiv.style.display = "flex"
})

closeBtn.addEventListener("click", () => {
    formDiv.style.display = "none"
})