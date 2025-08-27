import React, { useState } from "react";
import "./BulkPaymentList.css";

function BulkPaymentList() {
  // 🔹 Mock bulk payment data
  const [payments] = useState([
    { id: "1", orderId: "ORD001", fuelType: "Petrol", quantity: 100, pricePerLiter: 150, totalAmount: 15000, date: "2025-08-25" },
    { id: "2", orderId: "ORD002", fuelType: "Diesel", quantity: 80, pricePerLiter: 120, totalAmount: 9600, date: "2025-08-25" },
    { id: "3", orderId: "ORD003", fuelType: "Petrol", quantity: 50, pricePerLiter: 155, totalAmount: 7750, date: "2025-08-26" },
  ]);

  const totalAmount = payments.reduce((sum, p) => sum + p.totalAmount, 0);

  return (
    <div className="payments-list-container">
      {/* Navbar */}
      <nav className="payments-navbar">
        <div className="nav-title">Dasu Filling Station, Galle</div>
      </nav>

      {/* Logo */}
      <div className="payments-logo">
        <img alt="Logo" />
      </div>

      <div className="payments-content">
        <h2>📄 All Bulk Orders Income</h2>

        <div className="table-wrapper">
          <table className="payments-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Fuel Type</th>
                <th>Quantity (L)</th>
                <th>Price/L</th>
                <th>Total (Rs)</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {payments.map((p) => (
                <tr key={p.id}>
                  <td>{p.orderId}</td>
                  <td>{p.fuelType}</td>
                  <td>{p.quantity}</td>
                  <td>{p.pricePerLiter}</td>
                  <td>{p.totalAmount}</td>
                  <td>{p.date}</td>
                </tr>
              ))}
              <tr className="total-row">
                <td colSpan="4"><strong>Total</strong></td>
                <td colSpan="2"><strong>Rs. {totalAmount}</strong></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default BulkPaymentList;
