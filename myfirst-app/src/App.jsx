import React from 'react';
import AddtoCart from "./Addtocart";

function App(){

  let name = "John"


  return(
    //HTML Code
    <div>
      <h2>My Name is {name}</h2>
      <h1>Welcome to React</h1>
      <P>Hello Guys</P>
      <input placeholder='Enter your name' />

      <AddtoCart />
  
    </div>  
  )
}

export default App;