// Create your object here

let cart = {
    customerName: "Alex",
    totalPrice: 0,
    itemCount: 0
}

cart.item = ["apples", "bananas", "cherries"]

if (cart.item.length > 0) {
    cart.itemCount = cart.item.length
    cart.totalPrice = 99.99
    delete cart.customerName
}

// console.log(cart.item.length)
console.log(cart)