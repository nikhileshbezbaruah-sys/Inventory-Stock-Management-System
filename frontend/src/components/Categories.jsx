import { useState, useEffect } from "react";
import axios from "axios";

function Categories() {
  const [categories, setCategories] = useState([]);
  const [categoryName, setCategoryName] = useState("");

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = () => {
    axios
      .get("https://inventory-stock-management-system-40oz.onrender.com/categories")
      .then((response) => {
        setCategories(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const addCategory = () => {
    axios
      .post("https://inventory-stock-management-system-40oz.onrender.com/categories", {
        name: categoryName,
      })
      .then(() => {
        alert("Category Added Successfully!");
        setCategoryName("");
        loadCategories();
      })
      .catch((error) => {
        console.log(error);
      });
  };

  return (
    <div className="card">

      <h2>📂 Categories</h2>

      <div className="form-row">

        <input
          type="text"
          placeholder="Category Name"
          value={categoryName}
          onChange={(e) => setCategoryName(e.target.value)}
        />

        <button onClick={addCategory}>
          ➕ Add Category
        </button>

      </div>

      <table>

        <thead>
          <tr>
            <th>ID</th>
            <th>Category Name</th>
          </tr>
        </thead>

        <tbody>

          {categories.length > 0 ? (
            categories.map((category) => (
              <tr key={category.id}>
                <td>{category.id}</td>
                <td>{category.name}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan="2"
                style={{
                  textAlign: "center",
                  color: "#6B7280",
                  padding: "30px",
                  fontWeight: "500",
                }}
              >
                No categories available.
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

export default Categories;