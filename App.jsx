import React from "react";
const App = () => {
const [count, setCount] = React.useState(0);
const [currentImageIndex, setCurrentImageIndex] = React.useState(0);
const [color, setColor] = React.useState('red');
const [currency, setCurrency] = React.useState('USD');
const [amount, setAmount] = React.useState(100);
const images = [
    'https://via.placeholder.com/300?text=Image+1',
    'https://via.placeholder.com/300?text=Image+2',
    'https://via.placeholder.com/300?text=Image+3',
    'https://via.placeholder.com/300?text=Image+4'
  ];




  const nextImage = () => {
    setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prevIndex) => (prevIndex - 1 + images.length) % images.length);
  };

  const handleCurrencyChange = (e) => {
    setCurrency(e.target.value);
  };

  const handleAmountChange = (e) => {
    setAmount(e.target.value);
  };

  const convertCurrency = () => {
    const rates = { USD: 3.5, EUR: 4, GBP: 4.5 }; 
    const rate = rates[currency];
    return (amount * rate).toFixed(2);
  };

  return (
    <div>
    
      <h2>Count: {count}</h2>
      <button onClick={() => setCount(count + 1)}>+</button>
      <button onClick={() => setCount(count - 1)}>-</button>
      {count === 5 && <p>You reached 5!</p>}

      {/* גלריה של תמונות */}
      <div>
        <img src={images[currentImageIndex]} alt="Gallery" style={{ width: '300px', height: '200px' }} />
        <div>
          <button onClick={prevImage}>Back</button>
          <button onClick={nextImage}>Next</button>
        </div>
      </div>

      {/* בחירת צבע */}
      <div>
        <h2 style={{ color: color }}>Choose your favorite color:</h2>
        <select onChange={(e) => setColor(e.target.value)} value={color}>
          <option value="red">Red</option>
          <option value="green">Green</option>
          <option value="blue">Blue</option>
          <option value="orange">Orange</option>
        </select>
        <p>The color you selected is: {color}</p>
      </div>

      {/* מחשבון המרה */}
      <div>
        <h2>Currency Exchange</h2>
        <p>Enter the currency you want to exchange:</p>
        <select onChange={handleCurrencyChange} value={currency}>
          <option value="USD">USD</option>
          <option value="EUR">EUR</option>
          <option value="GBP">GBP</option>
        </select>
        <p>Enter the amount you want:</p>
        <input
          type="number"
          value={amount}
          onChange={handleAmountChange}
          placeholder="Amount"
        />
        <p>It will cost {convertCurrency()} NIS</p>
      </div>
    </div>
  );
}


export default App;
