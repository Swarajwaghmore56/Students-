import { useState } from "react";
import { addStudent } from "../api/studentApi";

function AddStudent({ refresh }) {
    const [name, setName] = useState("");
    const [course, setCourse] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        await addStudent({ name, course });

        setName("");
        setCourse("");
        refresh();
    };

    return (
        <div>
            <h2>Add Student</h2>

            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />

                <input
                    type="text"
                    placeholder="Course"
                    value={course}
                    onChange={(e) => setCourse(e.target.value)}
                />

                <button type="submit">Add</button>
            </form>
        </div>
    );
}

export default AddStudent;