import { useEffect, useState } from "react";
import { EmployeeCard } from "./components/EmployeeCard"

interface Employee {
  name: string;
  email: string;
  phone: string;
  address: {
    city: string;
  };
}

function App() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState<string>("");

  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        setLoading(true);
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        if (!response.ok) throw new Error('Failed to fetch employees');

        const data: Employee[] = await response.json();
        setEmployees(data);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchEmployees();
  }, []);

  if (loading) return <div className="text-center mt-10 text-xl text-slate-400">Loading...</div>;
  if (error) return <div className="text-center mt-10 text-xl text-red-500">Error: {error}</div>;

  const filteredEmployees = employees.filter((emp) => emp.name.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <div className="min-h-screen bg-slate-900 p-10">
      <h1 className="text-3xl font-bold text-white mb-6">Employee Handbook</h1>
      <input
        type="text"
        placeholder="Search by name..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="mb-6 p-2 w-full max-w-md rounded border border-slate-700 bg-slate-800 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      {filteredEmployees.length === 0 && (
        <div className="text-center mt-10 text-xl text-slate-400">No employees found.</div>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredEmployees.map((emp) => (
          <EmployeeCard
            key={emp.email}
            name={emp.name}
            email={emp.email}
            phone={emp.phone}
            city={emp.address.city}
          />
        ))}
      </div>
    </div>
  );
}

export default App