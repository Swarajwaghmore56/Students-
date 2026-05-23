import axios from "axios"
const BASE_URL = "http://localhost:3000/students";

export const getStudents = () => axios.get(BASE_URL);
export const addStudent = (data) => axios.post(BASE_URL, data);
export const deleteStudent = (id) => axios.delete(`${BASE_URL}/${id}`);