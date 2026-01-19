 Super Senior Backend Developer ‒ Live 
Coding Task (Node.js + MongoDB + Redis + 
WebSocket + Payment)  
Objective  
Candidate must build a backend service demonstrating: - Node.js API development - 
MongoDB schema design - Redis caching  - WebSocket real-time updates - Mock payment flow - Production-ready architecture 
understanding  ---  
Required Task Summary  
1. Product List API - GET /products - Data provided in `products.txt` - Use MongoDB 
or load from file (candidate’s choice) - Must implement Redis caching  
2. Order Creation API - POST /order/create - Payload: {  
"userId": "string", "products": [{"productId": "string", "qty": 1}] }  
3. Get Order Details API - GET /order/:id - Must show: - orderId  - products - amount - status (pending ¦ paid ¦ failed)  
4. Payment Mock API - POST /payment/checkout - Input: orderId - Output: Random 
success/failure - On success → update status = paid - Must emit WebSocket event: 
“order_status_updated”  
5. WebSocket Requirement - Client should receive: { "orderId": "...",  
"status": "paid" }  
6. DevOps Discussion Candidate must verbally explain: - How to containerize using 
Docker - Scaling Redis + MongoDB - CI/CD pipeline steps - Environment variable 
strategy  ---  
Evaluation Checklist  
Technical Areas Node.js architecture MongoDB schema & query optimization Redis 
caching implementation WebSocket event handling Payment flow logic Error & 
exception handling Code modularity & folder structure  
System Design & DevOps  
Deployment workflow   
Scaling approach   
Security & environment config   
Logging & monitoring strategy  ---   Deliverables During Interview 
 - Working endpoints (minimal) - WebSocket event demo - Short explanation of 
architecture decisions  ---   Files Provided - products.txt → Conta