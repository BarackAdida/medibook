import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import DoctorsListPage from "./pages/DoctorsListPage"
import DoctorDetailPage from "./pages/DoctorsDetailPage"
import BookAppointmentPage from "./pages/BookAppointmentPage"
import MyAppointmentsPage from "./pages/MyAppointMentsPage"
import { AppointmentsProvider } from "./context/AppointmentsContext";
import './App.css'

function App() {

  return (
    <AppointmentsProvider>
     <Navbar>
      <main>
        <Routes>
          <Route path="/" element={<DoctorsListPage />} />
          <Route path="doctors/:doctorId" element={<DoctorDetailPage />} />
          <Route path="/doctors/:doctorId/book" element={<BookAppointmentPage />} />
          <Route path="/appointments" element={<MyAppointmentsPage />} />
        </Routes>
      </main>
     </Navbar>
    </AppointmentsProvider>
  )
}

export default App
