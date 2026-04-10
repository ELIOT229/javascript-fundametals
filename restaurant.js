let orders = ["Fish", "Chips" , "Juice", "Chips", "Burger", "Chips"];
let count = orders.filter(item => item === "Chips").length;
console.log("Total chips orders:", count);