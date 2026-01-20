 createOrder - payment-approvepayment-update the order 

 to get product = http://localhost:5000/products
 to place order = http://localhost:5000/order/create

 prodcutId - 696e61514d229ecf8f41a285

 to check in post men  = post request
  {
  "userId": "user1",
  "products": [
    {
      "productId": "PRODUCT_ID",
      "qty": 1
    }
  ],
  "amount": 50000
}

 to create payment = http://localhost:5000/payment/paypal/create
 get link make payment
 and get update order