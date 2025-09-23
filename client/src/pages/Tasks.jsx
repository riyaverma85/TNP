import { useEffect, useState } from "react";
import API from "../api/api";
import TaskTable from "../components/TaskTable";

const Tasks = () => {
  const [tasks, setTasks] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("createdAt");
  const [order, setOrder] = useState("desc");

  const fetchTasks = async () => {
    const { data } = await API.get(`/tasks?page=${page}&search=${search}&sortBy=${sortBy}&order=${order}`);
    setTasks(data.tasks);
    setTotalPages(data.pages);
  };

  useEffect(() => {
    fetchTasks();
  }, [page, search, sortBy, order]);

  return (
    <div className="p-6">
      <h2 className="text-lg font-bold">Tasks</h2>

      {/* Search */}
      <input 
        placeholder="Search task..." 
        value={search} 
        onChange={(e) => setSearch(e.target.value)} 
        className="border p-2 my-2"
      />

      {/* Sorting */}
      <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="ml-2 p-2 border">
        <option value="createdAt">Date</option>
        <option value="status">Status</option>
        <option value="title">Title</option>
      </select>
      <select value={order} onChange={(e) => setOrder(e.target.value)} className="ml-2 p-2 border">
        <option value="desc">Desc</option>
        <option value="asc">Asc</option>
      </select>

      <TaskTable tasks={tasks} />

      {/* Pagination */}
      <div className="mt-4 flex gap-2">
        {Array.from({ length: totalPages }).map((_, i) => (
          <button 
            key={i} 
            onClick={() => setPage(i + 1)} 
            className={`px-3 py-1 border ${page === i + 1 ? "bg-blue-600 text-white" : ""}`}
          >
            {i + 1}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Tasks;
