function orderPizza(flavor, callback) {
  console.log("Ordering " + flavor + " pizza...");
  callback(); // call this when done
}

function pizzaReady() {
  console.log("Your pizza is ready! 🍕");
}

orderPizza("cheese", pizzaReady);

```
Output:
Ordering cheese pizza...
Your pizza is ready! 🍕
console.log(error)
```
