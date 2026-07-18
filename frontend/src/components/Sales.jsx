import { useState, useEffect } from "react";
import axios from "axios";

function Sales() {
  const [sales, setSales] = useState([]);
  const [products, setProducts] = useState([]);

  const [saleProductId, setSaleProductId] = useState("");
  const [saleQuantity, setSaleQuantity] = useState("");
  const [sellingPrice, setSellingPrice] = useState("");

  useEffect(() => {
    loadProducts();
    loadSales();
  }, []);

  const loadProducts = () => {
    axios
      .get("https://inventory-stock-management-system-40oz.onrender.com/products")
      .then((response) => {
        setProducts(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const loadSales = () => {
    axios
      .get("https://inventory-stock-management-system-40oz.onrender.com/sales")
      .then((response) => {
        setSales(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const addSale = () => {
    axios
      .post("https://inventory-stock-management-system-40oz.onrender.com/sales", {
        product_id: saleProductId,
        quantity: saleQuantity,
        selling_price: sellingPrice,
      })
      .then(() => {
        alert("Sale Added Successfully!");

        setSaleProductId("");
        setSaleQuantity("");
        setSellingPrice("");

        loadSales();
        loadProducts();
      })
      .catch((error) => {
        console.log(error);
        alert("Unable to complete sale.");
      });
  };

  return (
    <div className="card">

      <h2>💰 Sales Transactions</h2>

      <div className="form-row">

        <select
          value={saleProductId}
          onChange={(e) => setSaleProductId(e.target.value)}
        >
          <option value="">Select Product</option>

          {products.map((product) => (
            <option key={product.id} value={product.id}>
              {product.name}
            </option>
          ))}
        </select>

        <input
          type="number"
          placeholder="Quantity"
          value={saleQuantity}
          onChange={(e) => setSaleQuantity(e.target.value)}
        />

        <input
          type="number"
          placeholder="Selling Price"
          value={sellingPrice}
          onChange={(e) => setSellingPrice(e.target.value)}
        />

        <button onClick={addSale}>
          ➕ Add Sale
        </button>

      </div>

      <table>

        <thead>
          <tr>
            <th>ID</th>
            <th>Product</th>
            <th>Quantity</th>
            <th>Selling Price</th>
            <th>Date</th>
          </tr>
        </thead>

        <tbody>

          {sales.length > 0 ? (
            sales.map((sale) => (
              <tr key={sale.id}>
                <td>{sale.id}</td>
                <td>{sale.product_name}</td>
                <td>{sale.quantity}</td>
                <td>₹ {sale.selling_price}</td>
                <td>{sale.sale_date}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan="5"
                style={{
                  textAlign: "center",
                  color: "#6B7280",
                  padding: "30px",
                  fontWeight: "500",
                }}
              >
                No sales records available.
              </td>
            </tr>
          )}

        </tbody>

      </table>

      <br />
      <hr />
      <br />

    </div>
  );
}

export default Sales;