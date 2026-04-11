const fetch = require('node-fetch'); // or use axios if installed

const orderData = {
  "name": "Kasun",
  "product": "T-Shirt",
  "phone": "0771234567"
};

fetch('http://localhost:3000/order', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify(orderData)
})
.then(response => response.json())
.then(data => console.log('Order response:', data))
.catch(error => console.error('Error:', error));