/////// TESTING AND CREATING CONSTRUCTOR FUNCTIONS 
// function Pizza(topping,size, price){
//     this.topping=topping;
//     this.size=size;
//     this.price=price;
//     this.discribe=function(){
//         console.log(`A ${this.size} pizza with ${this.topping.join(", ")} 
//         on a ${this.price} cost`);
//     }
// }
// let pizza1=new Pizza(["spicy","hot"],"large",25);
// console.log(pizza1);
// pizza1.discribe();

class Pizzas{
    constructor(topping,size,price){
        this.topping=topping;
        this.size=size;
        this.price=price;
    }
    details(){
        console.log(`this pizza added ${this.topping} 
            and the size of pizza is ${this.size} 
            the total cost of pizza will be ${this.price}`)
    }
}
let piz1=new Pizzas(["corns"],"medium",26);
piz1.details();