const products = [
  { id: 1, name: "Phone",  price: 15000, stock: 0,  category: "Electronics" },
  { id: 2, name: "Laptop", price: 65000, stock: 5,  category: "Electronics" },
  { id: 3, name: "Watch",  price: 8000,  stock: 3,  category: "Accessories" },
  { id: 4, name: "Shirt",  price: 1200,  stock: 0,  category: "Clothing" },
  { id: 5, name: "Shoes",  price: 3500,  stock: 8,  category: "Clothing" }
]

// no stock product
const noStock = products
.filter(({stock}) => stock===0)
.map(({name,price}) => ({name,price}))
console.log(noStock)

// is there stock in electronic
const electricStock = products
.filter(({category}) => category === 'Electronics')
.some(({stock}) => stock > 0)
console.log(electricStock)

// find total of the all product
const sumOfTheProduct = products
.reduce((acc,curr) => {return acc + curr.price
},0)
console.log(sumOfTheProduct)

// is all product instock
const checkInStock = products
.every(({stock}) =>stock === 0) 
const result = checkInStock ? 'all available' : 'some out of stock'
console.log(result)

// low to high sorting
const sorted = products
  .sort((a, b) => a.price - b.price)
  .map(({name}) => name)
