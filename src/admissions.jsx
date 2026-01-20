
import './styles.css';
import { useState } from 'react';
import ADDPopUpModal from './component/admissions_popup_modal';

function Admissions() {
    const [admissions, setAdmissions] = useState(0);
    const [isModalOpen, setModalOpen] = useState(false);
    const [selectedStudent, setSelectedStudent] = useState({
        name: "",
        course: "",
        college: "",
        batch: "",
        section: ""
    });

    const increment = () => setAdmissions(admissions + 1);
    const decrement = () => setAdmissions(admissions - 1);

    return (
        <main>
            <h1>Admissions</h1>
            <h2>no of admissions: {admissions}</h2>
            <button onClick={increment}>Increase</button>
            <button onClick={decrement}>Decrease</button>

            <button onClick={() => {
                setSelectedStudent({
                    name: "Aayushma Kafle",
                    course: "CSIT",
                    college: "Shikshalaya",
                    batch: "2081",
                    section: "A"
                });
                setModalOpen(true);
            }}>
                View Aayushma's details
            </button>

            <button onClick={() => {
                setSelectedStudent({
                    name: "Sita Sharma",
                    course: "BCA",
                    college: "ABC College",
                    batch: "2080",
                    section: "B"
                });
                setModalOpen(true);
            }}>
                View Sita's details
            </button>

            <ADDPopUpModal
                isModalOpen={isModalOpen}
                setModalOpen={setModalOpen}
                name={selectedStudent.name}
                course={selectedStudent.course}
                college={selectedStudent.college}
                batch={selectedStudent.batch}
                section={selectedStudent.section}
            />
        </main>
    );
}

export default Admissions;