import React, { useState } from "react";
import "./EVPaymentList.css";

function EVPaymentDisplay() {
  // 🔹 Mock payment data
  const [payments] = useState([
    { id: "1", name: "Kavindu", card: "1234567890123456", vType: "Car", amount: 1500, expdate: "08/25", cvv: "123" },
    { id: "2", name: "Dasun", card: "9876543210987654", vType: "Bike", amount: 800, expdate: "09/26", cvv: "456" },
    { id: "3", name: "Nimali", card: "4567891234567891", vType: "Bus", amount: 3000, expdate: "05/27", cvv: "789" },
  ]);

  const totalAmount = payments.reduce((total, p) => total + Number(p.amount), 0);

  return (
    <div className="ev-display-container">
      <h2>EV Payment Records</h2>

      <div className="table-wrapper">
        <table className="ev-display-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Card</th>
              <th>Vehicle Type</th>
              <th>Amount</th>
              <th>Expiry</th>
              <th>CVV</th>
            </tr>
          </thead>
          <tbody>
            {payments.map((p, index) => (
              <tr key={p.id}>
                <td>{index + 1}</td>
                <td>{p.name}</td>
                <td>{".".repeat(p.card.length)}</td>
                <td>{p.vType}</td>
                <td>Rs. {p.amount}</td>
                <td>{p.expdate}</td>
                <td>{".".repeat(p.cvv.length)}</td>
              </tr>
            ))}
            <tr className="total-row">
              <td colSpan="4"><strong>Total</strong></td>
              <td colSpan="3"><strong>Rs. {totalAmount}</strong></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default EVPaymentDisplay;
