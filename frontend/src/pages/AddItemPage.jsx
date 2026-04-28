import { useNavigate } from "react-router-dom";
import ItemForm from "../components/ItemForm.jsx";

function AddItemPage() {
  const navigate = useNavigate();

  const handleAddItem = async (itemData) => {
    try {
      const response = await fetch("http://localhost:5000/api/items", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(itemData),
      });

      if (response.ok) {
        navigate("/");
      } else {
        const err = await response.json();
        alert("Server Error: " + err.message);
      }
    } catch (error) {
      alert("Network error: Make sure your backend is running on port 5000");
    }
  };

  return (
    <div className="page-container">
      <ItemForm onSubmit={handleAddItem} submitText="Add New Item" />
    </div>
  );
}

export default AddItemPage;