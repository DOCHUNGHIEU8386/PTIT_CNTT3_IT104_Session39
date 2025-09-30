import React, { useState, useMemo } from "react";
import { Student } from "../types/student";

interface Props {
  students: Student[];
}

const StudentSearchSortFilter: React.FC<Props> = ({ students }) => {
  const [search, setSearch] = useState("");
  const [filterGrade, setFilterGrade] = useState("All");
  const [sortBy, setSortBy] = useState("");

  const filteredStudents = useMemo(() => {
    let result = students;

    // Tìm kiếm theo tên
    if (search.trim() !== "") {
      result = result.filter((s) =>
        s.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    // Lọc theo lớp
    if (filterGrade !== "All") {
      result = result.filter((s) => s.grade === filterGrade);
    }

    // Sắp xếp
    if (sortBy === "name") {
      result = [...result].sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === "age") {
      result = [...result].sort((a, b) => a.age - b.age);
    }

    return result;
  }, [students, search, filterGrade, sortBy]);

  // Reset bộ lọc
  const resetFilters = () => {
    setSearch("");
    setFilterGrade("All");
    setSortBy("");
  };

  return (
    <div className="p-4 bg-white shadow rounded-lg">
      <h2 className="text-xl font-bold mb-4">Quản lý Sinh viên</h2>

      {/* Thanh công cụ */}
      <div className="flex flex-wrap gap-4 mb-6">
        <input
          type="text"
          placeholder="Tìm kiếm theo tên..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border rounded px-3 py-2 flex-1 min-w-[200px]"
        />

        <select
          value={filterGrade}
          onChange={(e) => setFilterGrade(e.target.value)}
          className="border rounded px-3 py-2"
        >
          <option value="All">Tất cả lớp</option>
          <option value="CNTT">CNTT</option>
          <option value="Kinh tế">Kinh tế</option>
          <option value="Ngôn ngữ">Ngôn ngữ</option>
        </select>

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="border rounded px-3 py-2"
        >
          <option value="">Mặc định</option>
          <option value="name">Sắp xếp theo tên</option>
          <option value="age">Sắp xếp theo tuổi</option>
        </select>

        <button
          onClick={resetFilters}
          className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
        >
          Reset
        </button>
      </div>

      {/* Bảng dữ liệu */}
      <table className="w-full border-collapse border">
        <thead>
          <tr className="bg-gray-100">
            <th className="border px-3 py-2">ID</th>
            <th className="border px-3 py-2">Tên</th>
            <th className="border px-3 py-2">Tuổi</th>
            <th className="border px-3 py-2">Lớp</th>
          </tr>
        </thead>
        <tbody>
          {filteredStudents.length > 0 ? (
            filteredStudents.map((s) => (
              <tr key={s.id} className="hover:bg-gray-50">
                <td className="border px-3 py-2">{s.id}</td>
                <td className="border px-3 py-2">{s.name}</td>
                <td className="border px-3 py-2">{s.age}</td>
                <td className="border px-3 py-2">{s.grade}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={4} className="text-center py-3 text-gray-500">
                Không tìm thấy sinh viên nào
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default StudentSearchSortFilter;
