
const Dashboard = ({ user }) => {
  return (
    <div className="p-6">
      <h1 className="text-xl font-bold">Welcome, {user?.name}</h1>
      <p>Role: {user?.role}</p>
    </div>
  );
};

export default Dashboard;
