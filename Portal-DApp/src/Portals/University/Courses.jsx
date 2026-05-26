import { useState } from "react";
import { getContract } from "../../web3/contract";

const UG_COURSES = ["BCA", "BBA", "BA", "BSc"];
const PG_COURSES = ["MA", "MBA", "MCA", "MSc"];

export default function Courses() {
  const [level, setLevel] = useState("UG");
  const [courseName, setCourseName] = useState("");
  const [loading, setLoading] = useState(false);

  const courses = level === "UG" ? UG_COURSES : PG_COURSES;

  async function handleAddCourse() {
    if (!courseName) return alert("Select a course");

    try {
      setLoading(true);

      const contract = await getContract();
      const levelEnum = level === "UG" ? 0 : 1;

      const tx = await contract.addCourse(courseName, levelEnum);
      await tx.wait();

      alert("Course added on blockchain");
      setCourseName("");
    } catch (err) {
      console.error(err);
      alert("Transaction failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex justify-center mt-12">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-xl">
        <h2 className="text-2xl font-bold text-center mb-6">
          Add Academic Course
        </h2>

        {/* Level Dropdown */}
        <label className="block text-sm font-semibold mb-2">
          Course Level
        </label>
        <select
          value={level}
          onChange={(e) => {
            setLevel(e.target.value);
            setCourseName("");
          }}
          className="w-full px-4 py-3 mb-5 border rounded-lg focus:ring-2 focus:ring-indigo-500"
        >
          <option value="UG">Undergraduate (UG)</option>
          <option value="PG">Postgraduate (PG)</option>
        </select>

        {/* Course Dropdown */}
        <label className="block text-sm font-semibold mb-2">
          Course Name
        </label>
        <select
          value={courseName}
          onChange={(e) => setCourseName(e.target.value)}
          className="w-full px-4 py-3 mb-6 border rounded-lg focus:ring-2 focus:ring-indigo-500"
        >
          <option value="">Select course</option>
          {courses.map((course) => (
            <option key={course} value={course}>
              {course}
            </option>
          ))}
        </select>

        <button
          onClick={handleAddCourse}
          disabled={loading}
          className="w-full py-3 text-lg font-semibold text-white bg-indigo-600 rounded-xl hover:bg-indigo-700 disabled:bg-gray-400"
        >
          {loading ? "Adding..." : "Add Course"}
        </button>
      </div>
    </div>
  );
}
