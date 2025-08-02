import React, { useEffect, useState } from 'react';
import './List.css';
import axios from 'axios';
import { toast } from 'react-toastify';

const List = () => {
  const url = "http://localhost:4000";
  const [list, setList] = useState([]);
  const [editing, setEditing] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    price: ''
  });

  const fetchList = async () => {
    try {
      const response = await axios.get(`${url}/api/food/list`);
      if (response.data.success) {
        setList(response.data.data);
      } else {
        toast.error("Failed to fetch food list");
      }
    } catch (error) {
      toast.error("Server error while fetching list");
    }
  };

  const removeFood = async (foodId) => {
    try {
      const response = await axios.post(`${url}/api/food/remove`, { id: foodId });
      if (response.data.success) {
        toast.success(response.data.message);
        fetchList();
      } else {
        toast.error("Failed to delete food");
      }
    } catch (error) {
      toast.error("Error deleting food");
    }
  };

  const handleEditClick = (item) => {
    setEditing(item._id);
    setFormData({
      name: item.name,
      category: item.category,
      price: item.price
    });
  };

  const handleEditSubmit = async () => {
    try {
      const response = await axios.post(`${url}/api/food/update`, {
        id: editing,
        ...formData
      });
      if (response.data.success) {
        toast.success("Food updated");
        setEditing(null);
        setFormData({ name: '', category: '', price: '' });
        fetchList();
      } else {
        toast.error("Update failed");
      }
    } catch (error) {
      toast.error("Server error while updating food");
    }
  };

  useEffect(() => {
    fetchList();
  }, []);

  return (
    <div className="list add flex-col">
      <p>All Foods List</p>

      <div className="list-table">
        <div className="list-table-format title">
          <b>Image</b>
          <b>Name</b>
          <b>Category</b>
          <b>Price</b>
          <b>Actions</b>
        </div>

        {list.map((item, index) => (
          <div key={index} className="list-table-format">
            <img src={`${url}/images/` + item.image} alt={item.name} />
            <p>{item.name}</p>
            <p>{item.category}</p>
            <p>Rs {item.price}</p>
            <div className="action-buttons">
              <button onClick={() => handleEditClick(item)}>✏️</button>
              <button onClick={() => removeFood(item._id)}>❌</button>
            </div>
          </div>
        ))}
      </div>

      {editing && (
        <div className="edit-modal">
          <h3>Edit Food</h3>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="Name"
          />
          <input
            type="text"
            value={formData.category}
            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
            placeholder="Category"
          />
          <input
            type="number"
            value={formData.price}
            onChange={(e) => setFormData({ ...formData, price: e.target.value })}
            placeholder="Price"
          />
          <div className="edit-buttons">
            <button onClick={handleEditSubmit}>Save</button>
            <button onClick={() => setEditing(null)}>Cancel</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default List;
