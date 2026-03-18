let items = document.querySelector(".offers-items")
let item = document.querySelectorAll(".offer-item")
let index = 0
function slider() {
    items.style.transform = `translateX(-${index * 100}%)`
}
function next() {
    index++
    if (index >= item.length) {
        index = 0;

    }
    slider()

}
function prev() {
    index--
    if (index < 0) {
        index = item.length - 1

    }
    slider()
}
document.querySelector(".next").addEventListener("click", next)
document.querySelector(".prev").addEventListener("click", prev)
const menuData = [
    {
        Image: "images/food1.png",
        type: "Mozza Cheese",
        price: "$12.00",
        desc: "Fresh mozzarella cheese with a soft texture and rich flavor."
    },
    {
        Image: "images/food2.png",
        type: "Cheddar Cheese",
        price: "$14.00",
        desc: "Classic cheddar cheese with a sharp and creamy taste."
    },
    {
        Image: "images/food3.png",
        type: "Parmesan Cheese",
        price: "$16.00",
        desc: "Aged parmesan cheese with a strong and salty flavor."
    },
    {
        Image: "images/food4.png",
        type: "Blue Cheese",
        price: "$18.00",
        desc: "Bold blue cheese with a distinctive aroma and taste."
    },
    {
        Image: "images/food5.png",
        type: "Cream Cheese",
        price: "$10.00",
        desc: "Smooth and creamy cheese perfect for light dishes."
    },
    {
        Image: "images/food6.png",
        type: "Cream Cheese",
        price: "$11.00",
        desc: "Soft cream cheese with a mild and fresh flavor."
    },
    {
        Image: "images/food7.jpeg",
        type: "Gouda Cheese",
        price: "$15.00",
        desc: "Dutch gouda cheese with a slightly sweet taste."
    },
    {
        Image: "images/food8.jpeg",
        type: "Ricotta Cheese",
        price: "$13.00",
        desc: "Light ricotta cheese, soft and perfect for desserts."
    },
    {
        Image: "images/food9.jpeg",
        type: "Swiss Cheese",
        price: "$17.00",
        desc: "Swiss cheese with holes and a nutty flavor."
    },
    {
        Image: "images/food10.jpeg",
        type: "Feta Cheese",
        price: "$14.00",
        desc: "Traditional feta cheese with a salty and tangy taste."
    },
    {
        Image: "images/food11.jpeg",
        type: "Provolone Cheese",
        price: "$16.00",
        desc: "Italian provolone cheese with a smooth smoky flavor."
    },
    {
        Image: "images/food12.jpeg",
        type: "Cheese Mix",
        price: "$20.00",
        desc: "A delicious mix of premium cheeses served together."
    }
];

const left = document.querySelector(".menu-items-left");
const right = document.querySelector(".menu-items-right");

for (let i = 0; i < menuData.length; i++) {
    const item = menuData[i];
    const parent = i < 6 ? left : right
    parent.innerHTML += `
    <div class="menu-item">
                            <img src="${item.Image}" alt="${item.type}">
                            <div class="">
                                <div class="h3p">
                                    <h3>${item.type} </h3>
                                    <span class="primary-text">${item.price}</span>

                                </div>
                                <p>${item.desc}</p>
                         </div>
                            </div>`

}

const BtnClose = document.getElementById("close");
const nextBtn = document.getElementById("next");
const prevBtn = document.getElementById("prev");
const BoxContainer = document.getElementById("boxContainer");
const boxItem = document.getElementById("boxItem");
const images = document.querySelectorAll(".img-gallery img");
let currentIndex = 0;
function showImage(index) {
    boxItem.style.backgroundImage = `url(${images[index].src})`
}
for (let i = 0; i < images.length; i++) {
    images[i].addEventListener("click", function () {
        currentIndex = i
        showImage(currentIndex)
        BoxContainer.style.display = "flex"
    })
}
BtnClose.addEventListener("click", function () {
    BoxContainer.style.display = "none";
})
nextBtn.addEventListener("click", function () {
    currentIndex++
    if (currentIndex >= images.length) {
        currentIndex = 0
    }
    showImage(currentIndex)
})
prevBtn.addEventListener("click", function () {
    currentIndex--
    if (currentIndex < 0) {
        currentIndex = images.length - 1
    }
    showImage(currentIndex)
})
document.getElementById("myform").addEventListener("submit", function (e) {
    e.preventDefault();
    let name = document.getElementById("Name").value;
    let email = document.getElementById("email").value;
    let Subject = document.getElementById("Subject").value;
    let Massege = document.getElementById("Massege").value;
    let nameError = document.getElementById("nameError")
    let emailError = document.getElementById("emailError")
    let subjectError = document.getElementById("subjectError")
    let massegeError = document.getElementById("massegeError")

    nameError.textContent = "";
    emailError.textContent = "";
    subjectError.textContent = "";
    massegeError.textContent = "";
    let valid = true;

    if (name === "") {
        nameError.textContent = "please enter your name";
        nameError.style.color = "red";
        valid = false;

    }
    else if (name.length < 3 || name.length > 13) {
        nameError.textContent = "your name should between 3:12"
        nameError.style.color = "red";
        valid = false
    }
     if (email === "") {
        emailError.textContent = "please enter your email"
        emailError.style.color = "red"
        valid = false
    }
     if (Subject === "") {
        subjectError.textContent = "please enter your Subject "
        subjectError.style.color = "red"
        valid = false
    }
     if (Massege === "") {
        massegeError.textContent = "please enter your Massege"
        massegeError.style.color = "red"
        valid = false
    }
    if (valid) {
        alert("Okay ✅ Form is valid");
    }

})