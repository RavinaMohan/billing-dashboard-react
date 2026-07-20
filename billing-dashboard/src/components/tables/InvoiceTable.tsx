import type { Invoice } from "../../types/invoice";
interface InvoiceTableProps {
  invoices: Invoice[];
  onEdit: (invoice: Invoice) => void;
  onDelete: (id: string) => void;
}


function InvoiceTable({
  invoices,
  onEdit,
  onDelete,
}: InvoiceTableProps)
{
  return (
    <div className="overflow-x-auto rounded-lg bg-white dark:bg-gray-800 shadow">
      <table className="min-w-full border-collapse">
        <thead className="bg-gray-100 dark:bg-gray-700">
          <tr>
            <th className="px-4 py-3 text-left text-black dark:text-white">Invoice ID</th>
            <th className="px-4 py-3 text-left text-black dark:text-white">Customer</th>
            <th className="px-4 py-3 text-left text-black dark:text-white">Amount</th>
            <th className="px-4 py-3 text-left text-black dark:text-white">Due Date</th>
            <th className="px-4 py-3 text-left text-black dark:text-white">Status</th>
            <th className="px-4 py-3 text-left text-black dark:text-white"> Actions</th>
          </tr>
        </thead>

        <tbody>
          {invoices.map((invoice) => (
            <tr
              key={invoice.id}
               className="border-b border-gray-200 hover:bg-gray-50 dark:border-gray-700 dark:hover:bg-gray-700"
            >
              <td className="px-4 py-3 text-black dark:text-white">{invoice.id}</td>

              <td className="px-4 py-3 text-black dark:text-white">
                {invoice.customer}
              </td>

              <td className="px-4 py-3 text-black dark:text-white">
                ₹{invoice.amount}
              </td>

              <td className="px-4 py-3 text-black dark:text-white">
                {invoice.dueDate}
              </td>

              <td className="px-4 py-3 text-black dark:text-white">
                <span
                  className={`rounded-full px-3 py-1 text-sm font-medium ${
                    invoice.status === "Paid"
                      ? "bg-green-100 text-green-700"
                      : "bg-yellow-100 text-yellow-700"
                  }`}
                >
                  {invoice.status}
                </span>
              </td>

            <td className="px-4 py-3 text-black dark:text-white">
  <div className="flex gap-2">
    <button
      onClick={() => onEdit(invoice)}
      className="rounded bg-blue-500 px-3 py-1 text-white hover:bg-blue-600"
    >
      Edit
    </button>

    <button
      onClick={() => onDelete(invoice.id)}
      className="rounded bg-red-500 px-3 py-1 text-white hover:bg-red-600"
    >
      Delete
    </button>
  </div>
</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default InvoiceTable;