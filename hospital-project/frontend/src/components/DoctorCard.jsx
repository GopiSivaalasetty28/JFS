function DoctorCard(props) {
  return (
    <div style={styles.card}>

      <img
        src={props.image}
        alt="doctor"
        style={styles.image}
      />

      <h2>{props.name}</h2>

      <p>{props.specialization}</p>

      <button style={styles.button}>
        Book Appointment
      </button>

    </div>
  );
}

const styles = {
  card: {
    backgroundColor: "white",
    width: "300px",
    padding: "20px",
    borderRadius: "10px",
    textAlign: "center",
    boxShadow: "0px 4px 10px rgba(0,0,0,0.1)",
  },

  image: {
    width: "100%",
    height: "250px",
    objectFit: "cover",
    borderRadius: "10px",
  },

  button: {
    marginTop: "15px",
    padding: "10px 20px",
    border: "none",
    backgroundColor: "#0077b6",
    color: "white",
    borderRadius: "5px",
    cursor: "pointer",
  },
};

export default DoctorCard;