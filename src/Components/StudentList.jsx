import { useEffect, useState } from "react";
import { getStudents, deleteStudent } from "../api/studentApi";

function StudentList() {
    const [students, setStudents] = useState([]);

    const fetchData = async () => {
        const res = await getStudents();
        setStudents(res.data);
    };

    const handleDelete = async (id) => {
        await deleteStudent(id);
        fetchData();
    };

    useEffect(() => {
        fetchData();
    }, []);

    return (
        <div>
            <h2>Student List</h2>

            <ul>
                {students.map((stu) => (
                    <li key={stu.id}>
                        {stu.name} - {stu.course}
                        <button onClick={() => handleDelete(stu.id)}>Delete</button>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default StudentList;