import { useEffect, useState } from "react";
import axios from "axios";

function Dashboard() {
  const [totalProducts, setTotalProducts] = useState(0);
  const [availableStock, setAvailableStock] = useState(0);
  const [lowStock, setLowStock] = useState(0);
  const [totalPurchases, setTotalPurchases] = useState(0);
  const [totalSales, setTotalSales] = useState(0);

  const loadDashboard = async () => {
    try {
      const productsResponse = await axios.get(
        "https://inventory-stock-management-system-40oz.onrender.com/products"
      );

      const purchasesResponse = await axios.get(
        "https://inventory-stock-management-system-40oz.onrender.com/purchases"
      );

      const salesResponse = await axios.get(
        "https://inventory-stock-management-system-40oz.onrender.com/sales"
      );

      const products = productsResponse.data;

      setTotalProducts(products.length);

      const stock = products.reduce(
        (total, product) => total + Number(product.quantity),
        0
      );

      setAvailableStock(stock);

      const low = products.filter(
        (product) => Number(product.quantity) < 5
      ).length;

      setLowStock(low);

      setTotalPurchases(purchasesResponse.data.length);

      setTotalSales(salesResponse.data.length);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    loadDashboard();

    const interval = setInterval(() => {
      loadDashboard();
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <h2>Dashboard</h2>

      <div className="dashboard-grid">

        <div className="dashboard-card">
          <div className="card-icon">📦</div>
          <h3>Total Products</h3>
          <h1>{totalProducts}</h1>
        </div>

        <div className="dashboard-card">
          <div className="card-icon">📈</div>
          <h3>Available Stock</h3>
          <h1>{availableStock}</h1>
        </div>

        <div className="dashboard-card">
          <div className="card-icon">⚠️</div>
          <h3>Low Stock</h3>
          <h1>{lowStock}</h1>
        </div>

        <div className="dashboard-card">
          <div className="card-icon">🛒</div>
          <h3>Total Purchases</h3>
          <h1>{totalPurchases}</h1>
        </div>

        <div className="dashboard-card">
          <div className="card-icon">💰</div>
          <h3>Total Sales</h3>
          <h1>{totalSales}</h1>
        </div>

      </div>

      <hr />
    </>
  );
}

export default Dashboard;