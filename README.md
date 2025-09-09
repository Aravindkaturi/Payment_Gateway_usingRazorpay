# 💳 Payment Web App

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white)
![Razorpay](https://img.shields.io/badge/Razorpay-02042B?style=for-the-badge&logo=razorpay&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)

A simple **MERN stack web application** with **Razorpay payment gateway integration**, built as part of learning full-stack development. The app demonstrates **routing, backend integration, payment handling, and database storage** with a clean UI.

---

## 🚀 Features
- 🏠 **Home Page** – Landing page with navigation.
- ℹ️ **About Page** – Information about the business.
- 🛠 **Service Page** – Displays services offered.
- 💰 **Payment Page** – Razorpay checkout integration.
- 🌐 **React Router** – For smooth navigation across pages.
- 🎨 **Background Image** – For a better UI experience.

---

## 🛠 Tech Stack
### Frontend:
- **React.js** – Component-based UI.
- **React Router DOM** – Routing between pages.

### Backend:
- **Node.js** – Server environment.
- **Express.js** – REST API handling.
- **Mongoose** – MongoDB object modeling.

### Database:
- **MongoDB** – Stores user/service/payment data.

### Payment:
- **Razorpay API** – Secure payment gateway integration.

### Utilities:
- **CORS** – Handles cross-origin requests.
- **dotenv** – Manages environment variables (e.g., DB connection, API keys).
- **Nodemon** – Auto-restarts server during development.

---

### Flow of the app

```mermaid
sequenceDiagram
    participant U as User (Frontend)
    participant F as Frontend (React)
    participant B as Backend (Express API)
    participant R as Razorpay Gateway
    participant DB as MongoDB

    U->>F: Clicks "Pay" button
    F->>B: Sends payment request (axios POST)
    B->>R: Create Razorpay Order (API call)
    R-->>B: Return order details
    B-->>F: Send order details to frontend
    F->>R: Open Razorpay checkout with order info
    R-->>F: Payment Success / Failure
    F->>B: Send payment result
    B->>DB: Store payment details
    B-->>F: Confirm payment status
    F-->>U: Show confirmation message
```
### ScreenShots
### Home page
<img width="1339" height="607" alt="image" src="https://github.com/user-attachments/assets/401418d3-748b-47bd-bac7-7955395bf8bb" />

### Payment page
<img width="1345" height="605" alt="image" src="https://github.com/user-attachments/assets/c818d4c5-6336-4690-b846-f647d4c23e96" />

### Razorpay interface
<img width="1359" height="602" alt="image" src="https://github.com/user-attachments/assets/d180dc4d-6039-4af1-99e5-51ec4832e96b" />

### Successful payment confirmation
<img width="1365" height="609" alt="image" src="https://github.com/user-attachments/assets/7aaa0bec-4377-4410-a83e-9ba6503181f8" />

### Backend storage of User data
<img width="1365" height="676" alt="image" src="https://github.com/user-attachments/assets/22807513-6dc2-4e1b-ae0f-42879511df02" />

### 📌 Future Improvements

- **✅ Add user authentication.**

- **✅ Store and retrieve payment history.**

- **✅ Improve UI with animations and better design**



