import React, {useRef} from "react";

export default function AppInput() {

    const changecolor = () => {

    }
 return (
    <div className='container' style={{ backgroundColor: color }}>
      <h1>Enter:</h1>
      <button onClick={changecolor}>Choose</button>
    </div>
  );
}

