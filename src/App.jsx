import { useState } from "react";
import StudentList from "./Components/StudentList";
import AddStudent from "./Components/AddStudent";

function App() {
  const [refresh, setRefresh] = useState(false);

  const reload = () => setRefresh(!refresh);

  return (
    <div>
      <h1>Student Management System</h1>

      <AddStudent refresh={reload} />
      <StudentList key={refresh} />
    </div>
  );
}

export default App;