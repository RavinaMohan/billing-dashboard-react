import type { Invoice } from "../../types/invoice";

interface InvoiceTableProps {
  invoices: Invoice[];
  onDelete: (id: number) => void;
  onEdit: (invoice: Invoice) => void;
}

function InvoiceTable({
  invoices,
  onDelete,
  onEdit,
}: InvoiceTableProps) {
  return (
    <div className="overflow-x-auto rounded-lg border border-gray-300 dark:border-gray-700">

      <table className="w-full text-left">

        <thead className="bg-gray-100 dark:bg-gray-700">
          <tr>

            <th className="px-6 py-4 font-semibold text-black dark:text-white">
              Invoice Number
            </th>

            <th className="px-6 py-4 font-semibold text-black dark:text-white">
              Amount
            </th>

            <th className="px-6 py-4 font-semibold text-black dark:text-white">
              Status
            </th>

            <th className="px-6 py-4 text-center font-semibold text-black dark:text-white">
              Actions
            </th>

          </tr>
        </thead>

        <tbody>

          {invoices.length === 0 ? (

            <tr>
              <td
                colSpan={4}
                className="px-6 py-8 text-center text-gray-500"
              >
                No invoices found
              </td>
            </tr>

          ) : (

            invoices.map((invoice) => (

              <tr
                key={invoice.id}
                className="border-t border-gray-200 dark:border-gray-700"
              >

                <td className="px-6 py-4 text-black dark:text-white">
                  {invoice.invoiceNumber}
                </td>

                <td className="px-6 py-4 text-black dark:text-white">
                  ₹{invoice.amount.toLocaleString("en-IN")}
                </td>

                <td className="px-6 py-4">

                  <span
                    className={`rounded-full px-3 py-1 text-sm font-medium ${invoice.status === "PAID"
                      ? "bg-green-100 text-green-700"
                      : "bg-yellow-100 text-yellow-700"
                      }`}
                  >
                    {invoice.status}
                  </span>

                </td>

                <td className="px-6 py-4">

                  <div className="flex justify-center gap-3">

                    {/* <button
                      onClick={() => onEdit(invoice)}
                      className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
                    >
                      Edit
                    </button> */}

                    <button
                      className="mr-3"
                      onClick={() => onEdit(invoice)}
                    >
                      ✏️
                    </button>

                    {/* <button
                      onClick={() => onDelete(invoice.id)}
                      className="rounded bg-red-600 px-4 py-2 text-white hover:bg-red-700"
                    >
                      Delete
                    </button> */}

                    <button
                      onClick={() => {
                        if (window.confirm("Are you sure you want to delete this customer?")) {
                          onDelete(invoice.id);
                        }
                      }}

                    >
                      🗑️
                    </button>

                  </div>

                </td>

              </tr>

            ))

          )}

        </tbody>

      </table>

    </div>
  );
}

export default InvoiceTable;