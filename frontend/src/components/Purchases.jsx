import { useState, useEffect } from "react";
import axios from "axios";

function Purchases() {
  const [purchases, setPurchases] = useState([]);
  const [products, setProducts] = useState([]);
  const [suppliers, setSuppliers] = useState([]);

  const [purchaseProductId, setPurchaseProductId] = useState("");
  const [purchaseSupplierId, setPurchaseSupplierId] = useState("");
  const [purchaseQuantity, setPurchaseQuantity] = useState("");
  const [purchasePrice, setPurchasePrice] = useState("");

  useEffect(() => {
    loadProducts();
    loadSuppliers();
    loadPurchases();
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

  const loadSuppliers = () => {
    axios
      .get("https://inventory-stock-management-system-40oz.onrender.com/suppliers")
      .then((response) => {
        setSuppliers(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const loadPurchases = () => {
    axios
      .get("https://inventory-stock-management-system-40oz.onrender.com/purchases")
      .then((response) => {
        setPurchases(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const addPurchase = () => {
    axios
      .post("https://inventory-stock-management-system-40oz.onrender.com/purchases", {
        product_id: purchaseProductId,
        supplier_id: purchaseSupplierId,
        quantity: purchaseQuantity,
        purchase_price: purchasePrice,
      })
      .then(() => {
        alert("Purchase Added Successfully!");

        setPurchaseProductId("");
        setPurchaseSupplierId("");
        setPurchaseQuantity("");
        setPurchasePrice("");

        loadPurchases();
        loadProducts();
      })
      .catch((error) => {
        console.log(error);
      });
  };

  return (
    <div className="card">

      <h2>🛒 Purchase Transactions</h2>

      <div className="form-row">

        <select
          value={purchaseProductId}
          onChange={(e) => setPurchaseProductId(e.target.value)}
        >
          <option value="">Select Product</option>

          {products.map((product) => (
            <option key={product.id} value={product.id}>
              {product.name}
            </option>
          ))}
        </select>

        <select
          value={purchaseSupplierId}
          onChange={(e) => setPurchaseSupplierId(e.target.value)}
        >
          <option value="">Select Supplier</option>

          {suppliers.map((supplier) => (
            <option key={supplier.id} value={supplier.id}>
              {supplier.name}
            </option>
          ))}
        </select>

        <input
          type="number"
          placeholder="Quantity"
          value={purchaseQuantity}
          onChange={(e) => setPurchaseQuantity(e.target.value)}
        />

        <input
          type="number"
          placeholder="Purchase Price"
          value={purchasePrice}
          onChange={(e) => setPurchasePrice(e.target.value)}
        />

        <button onClick={addPurchase}>
          ➕ Add Purchase
        </button>

      </div>

      <table>

        <thead>
          <tr>
            <th>ID</th>
            <th>Product</th>
            <th>Supplier</th>
            <th>Quantity</th>
            <th>Price</th>
            <th>Date</th>
          </tr>
        </thead>

        <tbody>

          {purchases.length > 0 ? (
            purchases.map((purchase) => (
              <tr key={purchase.id}>
                <td>{purchase.id}</td>
                <td>{purchase.product_name}</td>
                <td>{purchase.supplier_name}</td>
                <td>{purchase.quantity}</td>
                <td>₹ {purchase.purchase_price}</td>
                <td>{purchase.purchase_date}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan="6"
                style={{
                  textAlign: "center",
                  color: "#6B7280",
                  padding: "30px",
                  fontWeight: "500",
                }}
              >
                No purchase records available.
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

export default Purchases;