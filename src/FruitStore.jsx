import React from 'react';
import CartDetails from './CartDetails';
import './CartDetails.css'

const fruits=[
    {id:1, name:'Apple', price: '250Rs/kg', img:'/apple.jfif'},
    {id:2, name:'Banana', price: '50Rs/kg', img:'/banana.jfif'},
    {id:3, name:'Grapes', price: '200Rs/kg', img:'/grapes.jfif'},
    {id:4, name:'Orange', price: '1000Rs/kg', img:'/orange.jfif'},
    {id:5, name:'Guava', price: '150Rs/kg', img:'/guava.jfif'},
    {id:6, name:'Strawberry', price: '180Rs/kg', img:'/strawberry.jfif'},
    {id:7, name:'Pineapple', price: '220Rs/kg', img:'/pineapple.jfif'}
];



function FruitStore() {
   const [cart, setCart] = React.useState([]);
   const addToCart = (fruit) => {
    const existingFruit = cart.find((item) => item.id === fruit.id);
    if (existingFruit) {
      setCart(cart.map((item) => item.id === fruit.id ? { ...item, quantity: item.quantity + 1 } : item));
    } else {
      setCart([...cart, { ...fruit, quantity: 1 }]);
    }
  };
  return (
    <div className="container">
      <h1>Fresh Fruits Store</h1>
      <div className="grid">
        {fruits.map((fruit) => (
          <div key={fruit.id} className="card">
            <img src={fruit.img} alt={fruit.name}/>
            <span className="alt-text">{fruit.name} (Image not available)</span>
            <div className="card-content">
              <p>{fruit.name}</p>
              <p>{fruit.price}</p>
              <button onClick={() => addToCart(fruit)}>Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>

      <CartDetails cart={cart} setCart={setCart} />

    </div>
    );
}
export default FruitStore;