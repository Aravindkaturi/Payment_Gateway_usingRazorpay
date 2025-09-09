import React from "react";
import axios from "axios";

export default function Payment() {
  const handlePayment = async () => {
    try {
      const { data: order } = await axios.post("http://localhost:5000/create-order", {
        amount: 100000,
      });

      const options = {
        key: "rzp_test_RFOq7x93kzvgKM",
        amount: order.amount,
        currency: order.currency,
        name: "Aravind Enterprises",
        description: "Test Payment",
        order_id: order.id,
        handler: function (response) {
          alert("✅ Payment Successful! Payment ID: " + response.razorpay_payment_id);
        },
        prefill: {
          name: "Aravind",
          email: "aravind@example.com",
          contact: "9911111111",
        },
        theme: {
          color: "#ff0000ff",
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err) {
      console.error("Error creating order:", err);
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Payment Page</h1>
      <button onClick={handlePayment}>Pay</button>
    </div>
  );
}
