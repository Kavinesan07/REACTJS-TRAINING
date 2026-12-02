import { useState } from "react";

const Register = () => {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    phone: "",
    password: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const validate = () => {
    let newErrors = {};

    // Username validation
    if (!/^[a-zA-Z0-9]{3,15}$/.test(formData.username)) {
      newErrors.username = "Username must contain 3-15 letters or numbers";
    }

    // Email validation
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    // Phone validation
    if (!/^[6-9]\d{9}$/.test(formData.phone)) {
      newErrors.phone = "Please enter a valid 10-digit phone number";
    }

    // Password validation
    if (
      !/^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+])[A-Za-z\d!@#$%^&*()_+]{8,}$/.test(
        formData.password,
      )
    ) {
      newErrors.password =
        "Password must be 8+ characters, uppercase, number and special character";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validate()) {
      alert("Register successfully");
      console.log(formData);
    }
  };

  return (
    <div className="register">
      <h2>Register Form</h2>

      <form onSubmit={handleSubmit}>
        <label>Username</label>
        <input
          name="username"
          placeholder="Enter username"
          value={formData.username}
          onChange={handleChange}
        />
        <p className="error">{errors.username}</p>

        <label>Email</label>
        <input
          name="email"
          type="email"
          placeholder="Enter email"
          value={formData.email}
          onChange={handleChange}
        />
        <p className="error">{errors.email}</p>

        <label>Phone</label>
        <input
          name="phone"
          placeholder="Enter phone number"
          value={formData.phone}
          onChange={handleChange}
        />
        <p className="error">{errors.phone}</p>

        <label>Password</label>
        <input
          name="password"
          type="password"
          placeholder="Enter password"
          value={formData.password}
          onChange={handleChange}
        />
        <p className="error">{errors.password}</p>

        <button type="submit">Register</button>
      </form>
    </div>
  );
};

export default Register;
