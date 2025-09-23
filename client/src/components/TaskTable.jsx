const TaskTable = ({ tasks }) => {
  return (
    <table className="border w-full mt-4">
      <thead>
        <tr className="bg-gray-200">
          <th className="p-2 border">Title</th>
          <th className="p-2 border">Assigned To</th>
          <th className="p-2 border">Status</th>
          <th className="p-2 border">Created By</th>
        </tr>
      </thead>
      <tbody>
        {tasks.map((t) => (
          <tr key={t._id}>
            <td className="p-2 border">{t.title}</td>
            <td className="p-2 border">{t.assignedTo?.name || "-"}</td>
            <td className="p-2 border">{t.status}</td>
            <td className="p-2 border">{t.createdBy?.name}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default TaskTable;
