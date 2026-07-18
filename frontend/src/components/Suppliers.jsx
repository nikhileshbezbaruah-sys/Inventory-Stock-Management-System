import { useState, useEffect } from "react";
import axios from "axios";

function Suppliers() {
  const [suppliers, setSuppliers] = useState([]);
  const [supplierName, setSupplierName] = useState("");
  const [contact, setContact] = useState("");
  const [email, setEmail] = useState("");

  useEffect(() => {
    loadSuppliers();
  }, []);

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

  const addSupplier = () => {
    axios
      .post("https://inventory-stock-management-system-40oz.onrender.com/suppliers", {
        name: supplierName,
        contact,
        email,
      })
      .then(() => {
        alert("Supplier Added Successfully!");
        setSupplierName("");
        setContact("");
        setEmail("");
        loadSuppliers();
      })
      .catch((error) => {
        console.log(error);
      });
  };

  return (
    <div className="card">

      <h2>🚚 Suppliers</h2>

      <div className="form-row">

        <input
          type="text"
          placeholder="Supplier Name"
          value={supplierName}
          onChange={(e) => setSupplierName(e.target.value)}
        />

        <input
          type="text"
          placeholder="Contact Number"
          value={contact}
          onChange={(e) => setContact(e.target.value)}
        />

        <input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <button onClick={addSupplier}>
          ➕ Add Supplier
        </button>

      </div>

      <table>

        <thead>
          <tr>
            <th>ID</th>
            <th>Supplier Name</th>
            <th>Contact</th>
            <th>Email</th>
          </tr>
        </thead>

        <tbody>

          {suppliers.length > 0 ? (
            suppliers.map((supplier) => (
              <tr key={supplier.id}>
                <td>{supplier.id}</td>
                <td>{supplier.name}</td>
                <td>{supplier.contact}</td>
                <td>{supplier.email}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan="4"
                style={{
                  textAlign: "center",
                  color: "#6B7280",
                  padding: "30px",
                  fontWeight: "500",
                }}
              >
                No suppliers available.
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

export default Suppliers;