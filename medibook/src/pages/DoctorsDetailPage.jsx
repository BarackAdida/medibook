import { useParams, useNavigate, Link, data } from "react-router-dom";
import doctors from "../data/doctors";

function formatSlot(isoString) {
    const date = new Date(isoString)

    return data.toLocalString(undefined, {
        weekly: "short",
        month: "short",
        day: "numeric",
        hour: "numeric",
        minute: "2-digit",
    })
}

const DoctorDetailPage = () => {
    const { doctorId } = useParams();
    const navigate = useNavigate();

    const doctor = doctors.find((doc) => doc.id === doctorId);

    if (!doctor) {
        return (
            <div className="page-container">
                <p>Doctor Not Found.</p>
                <Link to="/"><i class="fa fa-long-arrow-left" aria-hidden="true"></i> Back to all doctors</Link>
            </div>
        );
    }
    return (
        <div className="page-container">
            <Link to="/" className="back-link">
                ← Back to all doctors
            </Link>

            <div className="doctor-detail">
                <img src={doctor.photo} alt={doctor.name} className="detail-photo" />
                <div>
                    <h1>{doctor.name}</h1>
                    <p className="specialty">{doctor.specialty}</p>
                    <p>⭐ {doctor.rating} · {doctor.experienceYears} years experience</p>
                    <p className="location">📍 {doctor.location}</p>
                    <p className="bio">{doctor.bio}</p>
                </div>
            </div>

            <h2>Available Slots</h2>
            {doctor.availableSlots.length === 0 ? (
                <p className="empty-state">No available slots right now.</p>
            ) : (
                <ul className="slots-list">
                    {doctor.availableSlots.map((slot) => (
                        <li key={slot}>{formatSlot(slot)}</li>
                    ))}
                </ul>
            )}

            <button
                className="book-btn"
                onClick={() => navigate(`/doctors/${doctor.id}/book`)}
            >
                Book an Appointment
            </button>
        </div>
    );
}

export default DoctorDetailPage;