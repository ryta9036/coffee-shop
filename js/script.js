document.addEventListener("DOMContentLoaded", function () {

AOS.init();

/* Loading */ window.addEventListener("load", () => { document.getElementById("loader").style.display = "none"; });

const coffees = [
    {
        name: "Iced Latte",
        price: "$3.75",
        image: "https://images.unsplash.com/photo-1671759545218-831c32bfe92d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGljZWQlMjBsYXR0ZXxlbnwwfHwwfHx8MA%3D%3D"
    },
    {
        name: "Cappuccino",
        price: "$3.75",
        image: "https://images.unsplash.com/photo-1517256064527-09c73fc73e38?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
        name: "Iced Americano",
        price: "$4",
        image: "https://plus.unsplash.com/premium_photo-1670469009826-db07ab733925?q=80&w=686&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
        name: "Iced matcha latte",
        price: "$5",
        image: "https://images.unsplash.com/photo-1749280447307-31a68eb38673?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
        name: "Honey lemon tea",
        price: "$3.75",
        image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
        name: "Iced Caramal cofe",
        price: "$3.50",
        image: "https://i.pinimg.com/736x/c0/56/40/c05640b17a45a4ef415188b20ee87285.jpg"
    },
    {
        name: "chocolate mint",
        price: "$3",
        image: "https://i.pinimg.com/1200x/3a/f0/cf/3af0cfb6e6af4e1efba7a4f5b4d922f8.jpg"
    },
    {
        name: "Iced chocolate",
        price: "$2.5",
        image: "https://i.pinimg.com/736x/0a/34/4c/0a344cfabbe54777fb3b1ff22405507c.jpg"
    },
    {
        name: "Strawberry Soda",
        price: "$2.88",
        image: "https://i.pinimg.com/1200x/2e/1a/e9/2e1ae99c2433e7260e2dadc3f5882651.jpg"
    },
    {
        name: "Matcha strawberry",
        price: "$3.25",
        image: "https://i.pinimg.com/736x/ec/78/8d/ec788d4906b39b317a5bf3dd703afdd0.jpg"
    },
    {
        name: "Lemon Soda",
        price: "$2.88",
        image: "https://i.pinimg.com/1200x/f9/f4/b5/f9f4b5fdfa7558cb85d4b50b7169138f.jpg"
    },
    {
        name: "Blueberry Soda",
        price: "$2.88",
        image: "https://i.pinimg.com/1200x/04/17/bd/0417bdc217b07c66fd1393ec1d271616.jpg"
    },
    {
        name: "Iced Coffee",
        price: "$3",
        image: "https://i.pinimg.com/736x/06/6c/b1/066cb1d8d1d78d7debdd5f2df1a48770.jpg"
    },
    {
        name: "hot Americano",
        price: "$3",
        image: "https://i.pinimg.com/1200x/d6/f2/e9/d6f2e9113aa8f9aef8b59a8e28bd7255.jpg"
    },
    {
        name: "Iced lemon cofe",
        price: "$5",
        image: "https://i.pinimg.com/736x/c6/f8/2d/c6f82d8e1cf39642ffedd8012ab479f8.jpg"
    }
];

const container =
    document.getElementById("menu-container");

coffees.forEach(coffee => {
    container.innerHTML += `
            <div class="bg-white p-3 rounded-2xl shadow-md border border-gray-100 inline-flex flex-col text-left" data-aos="fade-up">
                   <img src="${coffee.image}" class="w-56 h-56 object-cover rounded-xl flex-shrink-0" alt="${coffee.name}">
                <div class="flex flex-col justify-between flex-grow">   
                    <div>   
                        <h3 class="text-lg font-bold text-gray-800">${coffee.name}</h3>
                        <p class="text-gray-500 font-medium text-sm mt-0.5 mb-3">${coffee.price}</p>
                    </div>
                    
                   
                    <button class="bg-blue-600 text-white font-medium px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors text-xs self-start mx-1 mb-1">
                        Add to Cart
                    </button>
                </div>
            </div>    
            `;

});

document
    .getElementById("contactForm")
    .addEventListener("submit", function (e) {

        let email =
            document.getElementById("email").value;

        if (email === "") {
            alert("Please enter email");
            e.preventDefault();
        }
    });
}); 

const topBtn = document.getElementById("topBtn");

window.onscroll = function () {

    if (window.scrollY > 300) {
        topBtn.classList.remove("hidden");
    } else {
        topBtn.classList.add("hidden");
    }

}

topBtn.onclick = function () {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}