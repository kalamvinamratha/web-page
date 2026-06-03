import React, { useState } from 'react';
import axios from 'axios';

function App() {
  // 1. Initialize state for the form controls
  const [formData, setFormData] = useState({
    name: '',
    dob: '',
    email: '',
    phone: ''
  });
  const [message, setMessage] = useState('');

  // 2. Track input changes dynamically
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // 3. Handle Form Submission
  const handleSubmit = async (e) => {
    e.preventDefault(); // Prevent page reload
    try {
      const response = await axios.post('http://localhost:5000/api/submit', formData);
      setMessage(response.data.message);
    } catch (error) {
      setMessage(error.response?.data?.error || "Something went wrong.");
    }
  };

  return (
    <div style={{ maxWidth: '400px', margin: '50px auto', padding: '20px', border: '1px solid #ccc' }}>
      <h2>Registration Form</h2>
      {message && <p><strong>{message}</strong></p>}

      <form onSubmit={handleSubmit}>
        <div>
          <label>Name (Text Box Control):</label>
          <input type="text" name="name" value={formData.name} onChange={handleChange} required />
        </div>

        <div>
          <label>Date of Birth (Date Control):</label>
          <input type="date" name="dob" value={formData.dob} onChange={handleChange} required />
        </div>

        <div>
          <label>Email Address (Email Control):</label>
          <input type="email" name="email" value={formData.email} onChange={handleChange} required />
        </div>

        <div>
          <label>Mobile Phone Number (Tel Control):</label>
          <input type="tel" name="phone" value={formData.phone} onChange={handleChange} required />
        </div>

        <button type="submit" style={{ marginTop: '15px' }}>Submit Data</button>
      </form>
    </div>
  );
}

export default App;