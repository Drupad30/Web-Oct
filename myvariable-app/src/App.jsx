import React, { useState } from "react";

function App(){
  
  const [count, setCount] = useState(11);

  function Increase(){
     setCount(count + 1)
    
  }
  return(
    <div>
      <h2> Cart/Count/Like : {count} </h2>
      <button onClick={Increase}>Increase</button>
    </div>
  )
  

}

export default App;