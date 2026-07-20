import { useState } from "react";
import Button from "../../components/ui/Button";
import type { Invoice } from "../../types/invoice";
import InvoiceTable from "../../components/tables/InvoiceTable";

function Invoices() {
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [statusFilter, setStatusFilter] = useState("All");
  const [isEditing, setIsEditing] = useState(false);
  const [editingInvoiceId, setEditingInvoiceId] = useState("");
  const [deleteId, setDeleteId] = useState("");
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);


  const [customer, setCustomer] = useState("");
  const [amount, setAmount] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [status, setStatus] = useState<"Paid" | "Pending">("Pending");
  const [invoices, setInvoices] = useState<Invoice[]>([
    {
      id: "INV001",
      customer: "Ravina",
      amount: 12000,
      dueDate: "20-Jul-2026",
      status: "Paid",
    },
    {
      id: "INV002",
      customer: "Priya",
      amount: 8500,
      dueDate: "25-Jul-2026",
      status: "Pending",
    },
    {
      id: "INV003",
      customer: "Karthik",
      amount: 15000,
      dueDate: "28-Jul-2026",
      status: "Paid",
    },
  ]);
  const filteredInvoices = invoices.filter((invoice) => {
    const matchesSearch = invoice.customer
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "All" || invoice.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const handleSave = () => {
    const invoiceData: Invoice = {
      id: isEditing
        ? editingInvoiceId
        : `INV00${invoices.length + 1}`,
      customer,
      amount: Number(amount),
      dueDate,
      status,
    };

    if (isEditing) {
      const updatedInvoices = invoices.map((invoice) =>
        invoice.id === editingInvoiceId
          ? invoiceData
          : invoice
      );

      setInvoices(updatedInvoices);
    } else {
      setInvoices([...invoices, invoiceData]);
    }

    setCustomer("");
    setAmount("");
    setDueDate("");
    setStatus("Pending");

    setShowForm(false);
    setIsEditing(false);
    setEditingInvoiceId("");
  };

  const handleDeleteClick = (id: string) => {
  setDeleteId(id);
  setShowDeleteDialog(true);
};

const confirmDelete = () => {
  setInvoices(
    invoices.filter((invoice) => invoice.id !== deleteId)
  );

  setShowDeleteDialog(false);
  setDeleteId("");
};
  const handleEdit = (invoice: Invoice) => {
    setCustomer(invoice.customer);
    setAmount(invoice.amount.toString());
    setDueDate(invoice.dueDate);
    setStatus(invoice.status);

    setEditingInvoiceId(invoice.id);
    setIsEditing(true);
    setShowForm(true);
  };


  return (
    <div className="p-6">


      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-3xl font-bold text-black dark:text-white">
          Invoices
        </h1>

        <Button
          title="Add Invoice"
          onClick={() => setShowForm(true)}
        />
      </div>

      {/* Search & Status */}
      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <input
          type="text"
          placeholder="Search Customer..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full rounded-lg border border-gray-300 bg-white p-2 text-black dark:border-gray-600 dark:bg-gray-700 dark:text-white md:w-80"
        />

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="rounded-lg border border-gray-300 bg-white p-2 text-black dark:border-gray-600 dark:bg-gray-700 dark:text-white"
        >
          <option value="All">All</option>
          <option value="Paid">Paid</option>
          <option value="Pending">Pending</option>
        </select>
      </div>

      {/* Form */}
      {showForm && (
        <div className="mb-6 rounded-lg border border-gray-300 bg-white p-6 shadow dark:border-gray-700 dark:bg-gray-800">
          <h2 className="mb-4 text-xl font-semibold text-black dark:text-white">
            Add Invoice
          </h2>

          <div className="grid gap-4 md:grid-cols-2">
            <input
              type="text"
              placeholder="Customer Name"
              value={customer}
              onChange={(e) => setCustomer(e.target.value)}
              className="rounded-lg border border-gray-300 bg-white p-2 text-black dark:border-gray-600 dark:bg-gray-700 dark:text-white"
            />

            <input
              type="number"
              placeholder="Amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="rounded-lg border border-gray-300 bg-white p-2 text-black dark:border-gray-600 dark:bg-gray-700 dark:text-white"
            />

            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="rounded-lg border border-gray-300 bg-white p-2 text-black dark:border-gray-600 dark:bg-gray-700 dark:text-white"
            />

            <select
              value={status}
              onChange={(e) =>
                setStatus(e.target.value as "Paid" | "Pending")
              }
              className="rounded-lg border border-gray-300 bg-white p-2 text-black dark:border-gray-600 dark:bg-gray-700 dark:text-white"
            >
              <option value="Paid">Paid</option>
              <option value="Pending">Pending</option>
            </select>
          </div>

          <div className="mt-6 flex gap-3">
            <Button
              title={isEditing ? "Update" : "Save"}
              onClick={handleSave}
            />
            <button
              onClick={() => setShowForm(false)}
              className="rounded-lg bg-red-500 px-4 py-2 text-white"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {showDeleteDialog && (
  <div className="mb-6 rounded-lg border border-gray-300 bg-white p-6 shadow dark:border-gray-700 dark:bg-gray-800">
    <h2 className="text-xl font-semibold">
      Delete Invoice
    </h2>

    <p className="mt-3">
      Are you sure you want to delete this invoice?
    </p>

    <div className="mt-5 flex gap-3">
      <button
        onClick={() => {
          setShowDeleteDialog(false);
          setDeleteId("");
        }}
        className="rounded bg-gray-500 px-4 py-2 text-white"
      >
        Cancel
      </button>

      <button
        onClick={confirmDelete}
        className="rounded bg-red-600 px-4 py-2 text-white"
      >
        Delete
      </button>
    </div>
  </div>
)}

<InvoiceTable
  invoices={filteredInvoices}
  onEdit={handleEdit}
  onDelete={handleDeleteClick}
/>

    </div>
  );
}

export default Invoices;