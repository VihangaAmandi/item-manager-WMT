import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import ItemForm from "../components/ItemForm.jsx";

function EditItemPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [item, setItem] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:5000/api/items/${id}`)
      .then(res => res.json())
      .then(data => setItem(data));
  }, [id]);

  const handleUpdate = async (updatedData) => {
    try {
      const response = await fetch(`http://localhost:5000/api/items/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedData),
      });
      if (response.ok) navigate("/");
    } catch (error) {
      console.error("Error:", error);
    }
  };

  if (!item) return <div>Loading...</div>;

  return <ItemForm initialValues={item} onSubmit={handleUpdate} submitText="Update Item" />;
}

export default EditItemPage;