import React, { useState } from 'react';
import './DailySummary.css';


function SalesSummary() {
  const [prices, setPrices] = useState({});

  // 🟢 Mock demo data (no backend)
  const summaryData = {
    "2025-08-25": {
      Petrol: { totalLiters: 120, income: 45000 },
      Diesel: { totalLiters: 200, income: 60000 },
    },
    "2025-08-26": {
      Petrol: { totalLiters: 90, income: 34000 },
      Diesel: { totalLiters: 150, income: 45000 },
    },
  };

  // 💰 Handle price changes
  const handlePriceChange = (date, fuelType, value) => {
    setPrices(prev => ({
      ...prev,
      [date]: {
        ...prev[date],
        [fuelType]: value
      }
    }));
  };

  // 💾 Save prices
  const handleSavePrices = (date) => {
    alert(`Prices saved for ${date}: ${JSON.stringify(prices[date] || {})}`);
  };

  return (
    <div className="sale-records-page">
      <h2 className="sales-title">📊 Daily Sales Summary</h2>

      <div className="summary-table-card">
        {Object.entries(summaryData).map(([date, fuels]) => {
          const totalIncome = Object.values(fuels).reduce((sum, f) => sum + f.income, 0);
          const totalLiters = Object.values(fuels).reduce((sum, f) => sum + f.totalLiters, 0);

          return (
            <div key={date} className="summary-section">
              <h4>{date}</h4>

              {/* 💰 Price inputs */}
              <div className="price-entry-card">
                <h3>Enter Prices for {date}</h3>
                {Object.keys(fuels).map(fuelType => (
                  <div key={fuelType} className="fuel-price-input">
                    <label>
                      {fuelType} (Rs):
                      <input
                        type="number"
                        min="0"
                        step="0.01"
                        placeholder={`Price per liter for ${fuelType}`}
                        value={prices[date]?.[fuelType] || ''}
                        onChange={e => handlePriceChange(date, fuelType, e.target.value)}
                      />
                    </label>
                  </div>
                ))}
                <button
                  className="save-price-btn"
                  onClick={() => handleSavePrices(date)}
                >
                  💾 Save Prices
                </button>
              </div>

              {/* 📊 Table */}
              <table>
                <thead>
                  <tr>
                    <th>Fuel Type</th>
                    <th>Total Liters Sold</th>
                    <th>Income (Rs)</th>
                  </tr>
                </thead>
                <tbody>
                  {Object.entries(fuels).map(([fuelType, data]) => (
                    <tr key={fuelType}>
                      <td>{fuelType}</td>
                      <td>{data.totalLiters.toFixed(2)}</td>
                      <td>{data.income.toFixed(2)}</td>
                    </tr>
                  ))}
                  <tr className="total-row">
                    <td><strong>Total</strong></td>
                    <td><strong>{totalLiters.toFixed(2)}</strong></td>
                    <td><strong>{totalIncome.toFixed(2)}</strong></td>
                  </tr>
                </tbody>
              </table>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default SalesSummary;
