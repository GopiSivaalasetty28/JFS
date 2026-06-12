import DoctorCard from "../components/DoctorCard";

function Doctors() {

  const doctors = [
    {
      name: "Dr. John",
      specialization: "Cardiologist",
      image:
        "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d",
    },

    {
      name: "Dr. Smith",
      specialization: "Neurologist",
      image:
        "https://images.unsplash.com/photo-1559839734-2b71ea197ec2",
    },

    {
      name: "Dr. Emily",
      specialization: "Dentist",
      image:
        "https://images.unsplash.com/photo-1594824475317-6f9f6a8c2c8c",
    },
  ];

  return (
    <div style={styles.container}>

      <h1 style={styles.heading}>
        Our Doctors
      </h1>

      <div style={styles.cards}>

        {doctors.map((doctor, index) => (
          <DoctorCard
            key={index}
            name={doctor.name}
            specialization={doctor.specialization}
            image={doctor.image}
          />
        ))}

      </div>

    </div>
  );
}

const styles = {
  container: {
    padding: "50px",
    textAlign: "center",
  },

  heading: {
    marginBottom: "40px",
    color: "#023e8a",
  },

  cards: {
    display: "flex",
    justifyContent: "center",
    gap: "30px",
    flexWrap: "wrap",
  },
};

export default Doctors;