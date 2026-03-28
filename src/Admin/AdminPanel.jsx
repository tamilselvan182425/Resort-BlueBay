import { useState, useEffect } from "react";
import "./Admin.css";

function AdminPanel() {
  const [rooms, setRooms] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    details: "",
    image: ""
  });

  // Load rooms from LocalStorage
  useEffect(() => {
    const savedRooms = JSON.parse(localStorage.getItem("rooms")) || [];
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setRooms(savedRooms);
  }, []);

  // Save rooms to LocalStorage
  useEffect(() => {
    localStorage.setItem("rooms", JSON.stringify(rooms));
  }, [rooms]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const addRoom = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.price || !formData.details) {
      alert("Please fill all fields");
      return;
    }

    setRooms([
      ...rooms,
      {
        id: Date.now(),
        ...formData,
        price: Number(formData.price)
      }
    ]);

    setFormData({
      name: "",
      price: "",
      details: "",
      image: ""
    });
  };

  const deleteRoom = (id) => {
    if (window.confirm("Delete this room?")) {
      setRooms(rooms.filter((room) => room.id !== id));
    }
  };

  return (
    <div className="admin-page">
      <h1>🏨 Resort Admin Panel</h1>

      <form className="admin-form" onSubmit={addRoom}>
        <h2>Add New Room</h2>

        <input
          type="text"
          name="name"
          placeholder="Room Name"
          value={formData.name}
          onChange={handleChange}
        />

        <input
          type="number"
          name="price"
          placeholder="Price per Night"
          value={formData.price}
          onChange={handleChange}
        />

        <input
          type="text"
          name="image"
          placeholder="Image URL (optional)"
          value={formData.image}
          onChange={handleChange}
        />

        <textarea
          name="details"
          placeholder="Room Details"
          value={formData.details}
          onChange={handleChange}
        />

        <button type="submit">Add Room</button>
      </form>

      <div className="admin-list">
        <h2>All Rooms</h2>

        {rooms.length === 0 && <p>No rooms added yet.</p>}

        {rooms.map((room) => (
          <div className="admin-room-card" key={room.id}>
            <div>
              <h3>{room.name}</h3>
              <p>₹{room.price} / night</p>
              <p>{room.details}</p>
            </div>

            <button onClick={() => deleteRoom(room.id)}>
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AdminPanel;
