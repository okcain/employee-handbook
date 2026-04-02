import type { Employee } from "../types/index.ts";

export const fetchEmployees = async () => {
    const response = await fetch('https://jsonplaceholder.typicode.com/users');
    if (!response.ok) throw new Error('Failed to fetch employees');

    const data: Employee[] = await response.json();

    return data;
};