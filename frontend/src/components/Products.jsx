import { useState, useEffect } from "react";
import axios from "axios";
import { saveAs } from "file-saver";

function Products() {
  const [products, setProducts] = useState([]);

  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState("");
  const [price, setPrice] = useState("");

  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");

  useEffect(() => {
    loadProducts();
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

  const addProduct = () => {
    axios
      .post("https://inventory-stock-management-system-40oz.onrender.com/products", {
        name,
        quantity,
        price,
      })
      .then(() => {
        alert("Product Added Successfully!");
        setName("");
        setQuantity("");
        setPrice("");
        loadProducts();
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const deleteProduct = (id) => {
    axios
      .delete(`https://inventory-stock-management-system-40oz.onrender.com/products/${id}`)
      .then(() => {
        alert("Product Deleted Successfully!");
        loadProducts();
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const editProduct = (product) => {
    setEditingId(product.id);
    setName(product.name);
    setQuantity(product.quantity);
    setPrice(product.price);
  };

  const updateProduct = () => {
    axios
      .put(`https://inventory-stock-management-system-40oz.onrender.com/products/${editingId}`, {
        name,
        quantity,
        price,
      })
      .then(() => {
        alert("Product Updated Successfully!");
        setEditingId(null);
        setName("");
        setQuantity("");
        setPrice("");
        loadProducts();
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const exportCSV = () => {
    const csv =
      "ID,Name,Quantity,Price\n" +
      products
        .map(
          (product) =>
            `${product.id},${product.name},${product.quantity},${product.price}`
        )
        .join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    saveAs(blob, "products.csv");
  };

  return (
    <div className="card">
      <h2>📦 Products</h2>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "12px",
          alignItems: "center",
          marginBottom: "25px",
        }}
      >
        <input
          type="text"
          placeholder="Product Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="number"
          placeholder="Quantity"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
        />

        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />

        {editingId ? (
          <button onClick={updateProduct}>Update Product</button>
        ) : (
          <button onClick={addProduct}>Add Product</button>
        )}
      </div>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "12px",
          alignItems: "center",
          marginBottom: "25px",
        }}
      >
        <input
          type="text"
          placeholder="🔍 Search Product..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <button onClick={exportCSV}>📄 Export CSV</button>
      </div>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Quantity</th>
            <th>Price</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>

   {products
            .filter((product) =>
              product.name
                .toLowerCase()
                .includes(search.toLowerCase())
            )
            .map((product) => (
              <tr key={product.id}>
                <td>{product.id}</td>

                <td>{product.name}</td>

                <td>{product.quantity}</td>

                <td>₹ {product.price}</td>

                <td>
                  {product.quantity < 5 ? (
                    <span
                      style={{
                        background: "#FEE2E2",
                        color: "#DC2626",
                        padding: "8px 14px",
                        borderRadius: "30px",
                        fontWeight: "600",
                      }}
                    >
                      🔴 Low Stock
                    </span>
                  ) : (
                    <span
                      style={{
                        background: "#DCFCE7",
                        color: "#16A34A",
                        padding: "8px 14px",
                        borderRadius: "30px",
                        fontWeight: "600",
                      }}
                    >
                      🟢 In Stock
                    </span>
                  )}
                </td>

                <td
                  style={{
                    display: "flex",
                    gap: "10px",
                  }}
                >
                  <button
                    onClick={() => editProduct(product)}
                  >
                    ✏️ Edit
                  </button>

                  <button
                    style={{
                      background: "#EF4444",
                    }}
                    onClick={() =>
                      deleteProduct(product.id)
                    }
                  >
                    🗑 Delete
                  </button>
                </td>
              </tr>
            ))}
        </tbody>
      </table>

      <br />
      <hr />
      <br />
    </div>
  );
}

export default Products;     