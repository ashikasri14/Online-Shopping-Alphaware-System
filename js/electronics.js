let cart = [];

function addToCart(name, price){
    let product = {
        name: name,
        price: price,
        qty: 1
    };

    let exist = cart.find(item => item.name === name);

    if(exist){
        exist.qty += 1;
    }else{
        cart.push(product);
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    alert(name + " added to cart 🛒");
}

window.onload = () => {
    let storedCart = localStorage.getItem("cart");
    if(storedCart){
        cart = JSON.parse(storedCart);
    }
};
