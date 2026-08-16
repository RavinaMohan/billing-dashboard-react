import type { Customer } from "../../types/customer";

type CustomerTableProps = {
    customers: Customer[];
    onDelete: (id: number) => void;
    onEdit: (customer: Customer) => void;
};

function CustomerTable({
    customers,
    onDelete,
    onEdit,
}: CustomerTableProps) {
    return (
        <div className="overflow-hidden rounded-lg border bg-white dark:bg-gray-800 shadow">
            <table className="w-full">
                <thead className="bg-gray-100 dark:bg-gray-700">
                    <tr>
                        <th className="px-4 py-3 text-left text-black dark:text-white">Name</th>
                        <th className="px-4 py-3 text-left text-black dark:text-white">Email</th>
                        <th className="px-4 py-3 text-left text-black dark:text-white">Phone</th>
                        <th className="px-4 py-3 text-left text-black dark:text-white">Status</th>
                        <th className="px-4 py-3 text-center text-black dark:text-white">Action</th>
                    </tr>
                </thead>

                <tbody>
                    {customers.map((customer) => (
                        <tr
  key={customer.id}
  className="border-t border-gray-200 hover:bg-gray-50 dark:border-gray-700 dark:hover:bg-gray-700"
>
                            <td className="px-4 py-3 text-black dark:text-white">{customer.name}</td>
                            <td className="px-4 py-3 text-black dark:text-white">{customer.email}</td>
                            <td className="px-4 py-3 text-black dark:text-white">{customer.phone}</td>
                            <td className="px-4 py-3 text-black dark:text-white">{customer.status}</td>
                            <td className="px-4 py-3 text-center text-black dark:text-white">
                                <button
                                    className="mr-3"
                                    onClick={() => onEdit(customer)}
                                >
                                    ✏️
                                </button>

                                <button
                                onClick={() => {
  if (window.confirm("Are you sure you want to delete this customer?")) {
    onDelete(customer.id);
  }
}}
                                
                                
                              //  onClick={() => onDelete(customer.id)}
                                >
                                    🗑️
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default CustomerTable;