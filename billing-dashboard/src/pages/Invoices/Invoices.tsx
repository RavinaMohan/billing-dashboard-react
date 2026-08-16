import { useEffect, useState } from "react";
import Button from "../../components/ui/Button";
import type { Invoice } from "../../types/invoice";
import InvoiceTable from "../../components/tables/InvoiceTable";

function Invoices() {
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [statusFilter, setStatusFilter] = useState("All");

  const [isEditing, setIsEditing] = useState(false);
  const [editingInvoiceId, setEditingInvoiceId] = useState<number | null>(null);

  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);

  const [invoiceNumber, setInvoiceNumber] = useState("");
  const [amount, setAmount] = useState("");
  const [status, setStatus] = useState<"PAID" | "PENDING">("PENDING");

  const [invoices, setInvoices] = useState<Invoice[]>([]);

  // ==========================================
  // GET INVOICES
  // ==========================================

  useEffect(() => {
    fetch("https://billing-dashboard-backend-production.up.railway.app/invoices")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch invoices");
        }

        return response.json();
      })
      .then((data) => {
        setInvoices(data);
      })
      .catch((error) => {
        console.error("Error fetching invoices:", error);
      });
  }, []);

  // ==========================================
  // SEARCH + STATUS FILTER
  // ==========================================

  const filteredInvoices = invoices.filter((invoice) => {
    const matchesSearch = invoice.invoiceNumber
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "All" ||
      invoice.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  // ==========================================
  // ADD / UPDATE - POST / PUT
  // ==========================================

  const handleSave = async () => {
    try {
      const invoiceData = {
        invoiceNumber,
        amount: Number(amount),
        status,
      };

      // ======================================
      // UPDATE
      // ======================================

      if (isEditing && editingInvoiceId !== null) {
        const response = await fetch(
          `https://billing-dashboard-backend-production.up.railway.app/invoices/${editingInvoiceId}`,
          {
            method: "PUT",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(invoiceData),
          }
        );

        if (!response.ok) {
          throw new Error("Failed to update invoice");
        }

        const updatedInvoice = await response.json();

        setInvoices((previousInvoices) =>
          previousInvoices.map((invoice) =>
            invoice.id === updatedInvoice.id
              ? updatedInvoice
              : invoice
          )
        );
      }

      // ======================================
      // CREATE
      // ======================================

      else {
        const response = await fetch(
          "https://billing-dashboard-backend-production.up.railway.app/invoices",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(invoiceData),
          }
        );

        if (!response.ok) {
          throw new Error("Failed to create invoice");
        }

        const newInvoice = await response.json();

        setInvoices((previousInvoices) => [
          ...previousInvoices,
          newInvoice,
        ]);
      }

      // ======================================
      // RESET FORM
      // ======================================

      setInvoiceNumber("");
      setAmount("");
      setStatus("PENDING");

      setShowForm(false);
      setIsEditing(false);
      setEditingInvoiceId(null);

    } catch (error) {
      console.error("Error saving invoice:", error);
    }
  };

  // ==========================================
  // DELETE - DELETE
  // ==========================================

  const handleDeleteClick = (id: number) => {
    setDeleteId(id);
    setShowDeleteDialog(true);
  };

  const confirmDelete = async () => {
    if (deleteId === null) {
      return;
    }

    try {
      const response = await fetch(
        `https://billing-dashboard-backend-production.up.railway.app/invoices/${deleteId}`,
        {
          method: "DELETE",
        }
      );

      if (!response.ok) {
        throw new Error("Failed to delete invoice");
      }

      setInvoices((previousInvoices) =>
        previousInvoices.filter(
          (invoice) => invoice.id !== deleteId
        )
      );

      setShowDeleteDialog(false);
      setDeleteId(null);

    } catch (error) {
      console.error("Error deleting invoice:", error);
    }
  };

  // ==========================================
  // EDIT
  // ==========================================

  const handleEdit = (invoice: Invoice) => {
    setInvoiceNumber(invoice.invoiceNumber);
    setAmount(invoice.amount.toString());

    setStatus(
      invoice.status === "PAID"
        ? "PAID"
        : "PENDING"
    );

    setEditingInvoiceId(invoice.id);
    setIsEditing(true);
    setShowForm(true);
  };

  // ==========================================
  // CANCEL FORM
  // ==========================================

  const cancelForm = () => {
    setShowForm(false);
    setIsEditing(false);
    setEditingInvoiceId(null);

    setInvoiceNumber("");
    setAmount("");
    setStatus("PENDING");
  };

  return (
    <div className="m-2">

      {/* ================= HEADER ================= */}

      <div className="pt-6 mb-6 flex items-center justify-between">

        <h1 className="text-3xl font-bold text-black dark:text-white">
          Invoices
        </h1>

        <Button
          title="Add Invoice"
          onClick={() => {
            setIsEditing(false);
            setEditingInvoiceId(null);

            setInvoiceNumber("");
            setAmount("");
            setStatus("PENDING");

            setShowForm(true);
          }}
        />

      </div>


      {/* ================= SEARCH & FILTER ================= */}

      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">

        <input
          type="text"
          placeholder="Search Invoice Number..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
          className="w-full rounded-lg border border-gray-300 bg-white p-2 text-black dark:border-gray-600 dark:bg-gray-700 dark:text-white md:w-80"
        />

        <select
          value={statusFilter}
          onChange={(e) =>
            setStatusFilter(e.target.value)
          }
          className="rounded-lg border border-gray-300 bg-white p-2 text-black dark:border-gray-600 dark:bg-gray-700 dark:text-white"
        >
          <option value="All">All</option>
          <option value="PAID">Paid</option>
          <option value="PENDING">Pending</option>
        </select>

      </div>


      {/* ================= FORM ================= */}

      {showForm && (

        <div className="mb-6 rounded-lg border border-gray-300 bg-white p-6 shadow dark:border-gray-700 dark:bg-gray-800">

          <h2 className="mb-4 text-xl font-semibold text-black dark:text-white">

            {isEditing
              ? "Edit Invoice"
              : "Add Invoice"}

          </h2>

          <div className="grid gap-4 md:grid-cols-2">

            <input
              type="text"
              placeholder="Invoice Number"
              value={invoiceNumber}
              onChange={(e) =>
                setInvoiceNumber(e.target.value)
              }
              className="rounded-lg border border-gray-300 bg-white p-2 text-black dark:border-gray-600 dark:bg-gray-700 dark:text-white"
            />

            <input
              type="number"
              placeholder="Amount"
              value={amount}
              onChange={(e) =>
                setAmount(e.target.value)
              }
              className="rounded-lg border border-gray-300 bg-white p-2 text-black dark:border-gray-600 dark:bg-gray-700 dark:text-white"
            />

            <select
              value={status}
              onChange={(e) =>
                setStatus(
                  e.target.value as
                    | "PAID"
                    | "PENDING"
                )
              }
              className="rounded-lg border border-gray-300 bg-white p-2 text-black dark:border-gray-600 dark:bg-gray-700 dark:text-white"
            >
              <option value="PAID">
                Paid
              </option>

              <option value="PENDING">
                Pending
              </option>

            </select>

          </div>


          <div className="mt-6 flex gap-3">

            <Button
              title={
                isEditing
                  ? "Update"
                  : "Save"
              }
              onClick={handleSave}
            />

            <button
              onClick={cancelForm}
              className="rounded-lg bg-red-500 px-4 py-2 text-white"
            >
              Cancel
            </button>

          </div>

        </div>
      )}


      {/* ================= DELETE DIALOG ================= */}

      {showDeleteDialog && (

        <div className="mb-6 rounded-lg border border-red-300 bg-white p-6 shadow dark:bg-gray-800">

          <h2 className="text-xl font-semibold text-red-600">
            Delete Invoice
          </h2>

          <p className="mt-3">
            Are you sure you want to delete this invoice?
          </p>

          <div className="mt-5 flex gap-3">

            <button
              onClick={() => {
                setShowDeleteDialog(false);
                setDeleteId(null);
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


      {/* ================= TABLE ================= */}

      <InvoiceTable
        invoices={filteredInvoices}
        onDelete={handleDeleteClick}
        onEdit={handleEdit}
      />

    </div>
  );
}

export default Invoices;