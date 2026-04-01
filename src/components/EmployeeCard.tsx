interface EmployeeCardProps {
    name: string;
    email: string;
    phone: string;
    city: string;
}

export function EmployeeCard({ name, email, phone, city }: EmployeeCardProps) {
    return (
        <div className="p-6 max-w-sm w-full bg-slate-800 rounded-xl shadow-lg flex flex-col gap-4 border border-slate-700">
            <h2 className="text-xl font-bold text-white">{name}</h2>
            <p className="text-slate-400">Email: {email}</p>
            <p className="text-slate-400">Phone: {phone}</p>
            <p className="text-slate-400">City: {city}</p>
        </div>
    );
}