import React, { useEffect, useState } from 'react';
import './Add.css';
import { assets } from '../../assets/assets';
import axios from 'axios';
import { useLocation, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const Add = () => {
  const url = "http://localhost:4000";
  const navigate = useNavigate();
  const location = useLocation();

  const food = location.state?.food || null;

  const [image, setImage] = useState(null);
  const [data, setData] = useState({
    name: "",
    description: "",
    price: "",
    category: "Salad"
  });

  useEffect(() => {
    if (food) {
      setData({
        name: food.name,
        description: food.description,
        price: food.price,
        category: food.category
      });
      setImage(`${url}/images/${food.image}`);
    }
  }, [food]);

  const onChangeHandler = (event) => {
    const { name, value } = event.target;
    setData(prevData => ({ ...prevData, [name]: value }));
  };

  const onSubmitHandler = async (event) => {
    event.preventDefault();

    try {
      if (food) {
        // EDIT mode
        const response = await axios.post(`${url}/api/food/update`, {
          id: food._id,
          name: data.name,
          description: data.description,
          price: data.price,
          category: data.category
        });

        if (response.data.success) {
          toast.success("Food item updated!");
          navigate('/list');
        } else {
          toast.error("Update failed");
        }
      } else {
        // ADD mode
        const formData = new FormData();
        formData.append("name", data.name);
        formData.append("description", data.description);
        formData.append("price", Number(data.price));
        formData.append("category", data.category);
        formData.append("image", image);

        const response = await axios.post(`${url}/api/food/add`, formData);

        if (response.data.success) {
          toast.success("Food item added!");
          setData({
            name: "",
            description: "",
            price: "",
            category: "Salad"
          });
          setImage(null);
        } else {
          toast.error("Failed to add food item.");
        }
      }
    } catch (error) {
      console.error("Error:", error);
      toast.error("Server error.");
    }
  };

  return (
    <div className='add'>
      <form className='flex-col' onSubmit={onSubmitHandler}>
        <div className="add-img-upload flex-col">
          <p>{food ? "Current Image (editing)" : "Upload Image"}</p>
          <label htmlFor="image">
            <img
              src={image instanceof File ? URL.createObjectURL(image) : image || assets.upload_area}
              alt="Preview"
              style={{ cursor: 'pointer' }}
            />
          </label>
          {!food && (
            <input
              onChange={(e) => setImage(e.target.files[0])}
              type="file"
              id="image"
              hidden
              required
              accept="image/*"
            />
          )}
        </div>

        <div className="add-product-name flex-col">
          <p>Product Name</p>
          <input
            onChange={onChangeHandler}
            value={data.name}
            type="text"
            name='name'
            placeholder='Type here'
            required
          />
        </div>

        <div className="add-product-description flex-col">
          <p>Product Description</p>
          <textarea
            onChange={onChangeHandler}
            value={data.description}
            name="description"
            rows="6"
            placeholder='Write content here'
            required
          />
        </div>

        <div className="add-category-price">
          <div className="add-category flex-col">
            <p>Product category</p>
            <select
              onChange={onChangeHandler}
              name="category"
              value={data.category}
              required
            >
              <option value="Salad">Salad</option>
              <option value="Rolls">Rolls</option>
              <option value="Deserts">Deserts</option>
              <option value="Sandwich">Sandwich</option>
              <option value="Cake">Cake</option>
              <option value="Pure Veg">Pure Veg</option>
              <option value="Pasta">Pasta</option>
              <option value="Noodles">Noodles</option>
            </select>
          </div>

          <div className="add-price flex-col">
            <p>Product Price</p>
            <input
              onChange={onChangeHandler}
              value={data.price}
              type="number"
              name='price'
              placeholder='Rs 100'
              required
              min="0"
              step="0.01"
            />
          </div>
        </div>

        <button type='submit' className='add-btn'>
          {food ? "UPDATE" : "ADD"}
        </button>
      </form>
    </div>
  );
};

export default Add;
