import React from "react";
import StudentSearchSortFilter from "./components/StudentSearchSortFilter";
import { Student } from "./types/student";

const students: Student[] = [
  { id: 1, name: "Nguyen Van A", age: 20, grade: "CNTT" },
  { id: 2, name: "Tran Thi B", age: 19, grade: "Kinh tế" },
  { id: 3, name: "Le Van C", age: 21, grade: "Ngôn ngữ" },
  { id: 4, name: "Pham Thi D", age: 22, grade: "CNTT" },
  { id: 5, name: "Hoang Van E", age: 18, grade: "Kinh tế" },
];

function App() {
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <StudentSearchSortFilter students={students} />
    </div>
  );
}

export default App;
