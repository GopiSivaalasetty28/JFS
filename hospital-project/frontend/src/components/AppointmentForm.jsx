import { useState } from "react";

function AppointmentForm() {

  const [formData, setFormData] = useState({
    name: "",
    doctor: "",
    date: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    alert("Appointment Booked!");

    console.log(formData);
  };

  return (
    <div style={styles.container}>

      <h1 style={styles.heading}>
        Book Appointment
      </h1>

      <form onSubmit={handleSubmit} style={styles.form}>

        <input
          type="text"
          name="name"
          placeholder="Enter Your Name"
          onChange={handleChange}
          style={styles.input}
        />

        <input
          type="text"
          name="doctor"
          placeholder="Doctor Name"
          onChange={handleChange}
          style={styles.input}
        />

        <input
          type="date"
          name="date"
          onChange={handleChange}
          style={styles.input}
        />

        <button type="submit" style={styles.button}>
          Book Now
        </button>

      </form>

    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    padding: "50px",
  },

  heading: {
    marginBottom: "30px",
    color: "#023e8a",
  },

  form: {
    width: "350px",
    display: "flex",
    flexDirection: "column",
    gap: "20px",
    backgroundColor: "white",
    padding: "30px",
    borderRadius: "10px",
    boxShadow: "0px 4px 10px rgba(0,0,0,0.1)",
  },

  input: {
    padding: "12px",
    borderRadius: "5px",
    border: "1px solid #ccc",
    fontSize: "16px",
  },

  button: {
    padding: "12px",
    border: "none",
    backgroundColor: "#0077b6",
    color: "white",
    fontSize: "16px",
    borderRadius: "5px",
    cursor: "pointer",
  },
};

export default AppointmentForm;