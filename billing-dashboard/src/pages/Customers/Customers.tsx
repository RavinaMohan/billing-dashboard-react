import { useEffect, useState } from "react";
import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import CustomerTable from "../../components/tables/CustomerTable";
import type { Customer } from "../../types/customer";
import * as XLSX from "xlsx";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

function Customers() {
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 5;

  const [editingCustomer, setEditingCustomer] =
    useState<Customer | null>(null);

  const [customers, setCustomers] = useState<Customer[]>([]);

  // =========================
  // GET CUSTOMERS
  // =========================

  useEffect(() => {
    fetch("https://billing-dashboard-backend-production.up.railway.app/customers?page=0&size=100")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch customers");
        }

        return response.json();
      })
      .then((data) => {
        setCustomers(data.content);
      })
      .catch((error) => {
        console.error("Error fetching customers:", error);
      });
  }, []);

  // =========================
  // SEARCH
  // =========================

  const filteredCustomers = customers.filter((customer) =>
    customer.name
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  // =========================
  // FRONTEND PAGINATION
  // =========================

  const indexOfLastCustomer =
    currentPage * rowsPerPage;

  const indexOfFirstCustomer =
    indexOfLastCustomer - rowsPerPage;

  const currentCustomers = filteredCustomers.slice(
    indexOfFirstCustomer,
    indexOfLastCustomer
  );

  const totalPages = Math.ceil(
    filteredCustomers.length / rowsPerPage
  );

  // =========================
  // ADD CUSTOMER - POST
  // =========================

  const saveCustomer = async () => {
    try {
      const response = await fetch(
        "https://billing-dashboard-backend-production.up.railway.app/customers",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name,
            email,
            phone,
            status: "ACTIVE",
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to create customer");
      }

      const newCustomer = await response.json();

      setCustomers((previousCustomers) => [
        ...previousCustomers,
        newCustomer,
      ]);

      setName("");
      setEmail("");
      setPhone("");

      setShowModal(false);

    } catch (error) {
      console.error(
        "Error creating customer:",
        error
      );
    }
  };

  // =========================
  // DELETE CUSTOMER - DELETE
  // =========================

  const deleteCustomer = async (id: number) => {
    try {
      const response = await fetch(
        `https://billing-dashboard-backend-production.up.railway.app/customers/${id}`,
        {
          method: "DELETE",
        }
      );

      if (!response.ok) {
        throw new Error("Failed to delete customer");
      }

      setCustomers((previousCustomers) =>
        previousCustomers.filter(
          (customer) => customer.id !== id
        )
      );

    } catch (error) {
      console.error(
        "Error deleting customer:",
        error
      );
    }
  };

  // =========================
  // START EDIT
  // =========================

  const editCustomer = (customer: Customer) => {
    setEditingCustomer(customer);

    setName(customer.name);
    setEmail(customer.email);
    setPhone(customer.phone);

    setShowModal(true);
  };

  // =========================
  // UPDATE CUSTOMER - PUT
  // =========================

  const updateCustomer = async () => {
    if (!editingCustomer) {
      return;
    }

    try {
      const response = await fetch(
        `https://billing-dashboard-backend-production.up.railway.app/customers/${editingCustomer.id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name,
            email,
            phone,
            status: editingCustomer.status.toUpperCase(),
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to update customer");
      }

      const updatedCustomer = await response.json();

      setCustomers((previousCustomers) =>
        previousCustomers.map((customer) =>
          customer.id === updatedCustomer.id
            ? updatedCustomer
            : customer
        )
      );

      setEditingCustomer(null);

      setName("");
      setEmail("");
      setPhone("");

      setShowModal(false);

    } catch (error) {
      console.error(
        "Error updating customer:",
        error
      );
    }
  };

  // =========================
  // EXPORT EXCEL
  // =========================

  const exportToExcel = () => {
    const worksheet =
      XLSX.utils.json_to_sheet(customers);

    const workbook = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(
      workbook,
      worksheet,
      "Customers"
    );

    XLSX.writeFile(
      workbook,
      "Customers.xlsx"
    );
  };

  // =========================
  // EXPORT PDF
  // =========================

  const exportToPDF = () => {
    const doc = new jsPDF();

    doc.setFontSize(18);
    doc.text(
      "Billing Dashboard",
      14,
      15
    );

    doc.setFontSize(14);
    doc.text(
      "Customer Report",
      14,
      25
    );

    autoTable(doc, {
      startY: 35,
      head: [
        ["ID", "Name", "Email", "Phone"],
      ],
      body: filteredCustomers.map(
        (customer) => [
          customer.id,
          customer.name,
          customer.email,
          customer.phone,
        ]
      ),
    });

    doc.save("Customers.pdf");
  };

  // =========================
  // RENDER
  // =========================

  return (
    <div>

      {/* HEADER */}

      <div className="mb-6 flex items-center justify-between">

        <h1 className="text-3xl font-bold text-black dark:text-white">
          Customers
        </h1>

        <div className="flex gap-3">

          <Button
            title="Export Excel"
            onClick={exportToExcel}
            className="bg-green-600 hover:bg-green-700"
          />

          <Button
            title="Export PDF"
            onClick={exportToPDF}
            className="bg-red-600 hover:bg-red-700"
          />

          <Button
            title="Add Customer"
            onClick={() => {
              setEditingCustomer(null);

              setName("");
              setEmail("");
              setPhone("");

              setShowModal(true);
            }}
          />

        </div>

      </div>


      {/* SEARCH */}

      <div className="mb-6">

        <Input
          placeholder="Search Customer..."
          value={search}
          onChange={(event) => {
            setSearch(event.target.value);
            setCurrentPage(1);
          }}
        />

      </div>


      {/* ADD / EDIT MODAL */}

      {showModal && (

        <div className="mb-6 rounded-lg border border-gray-300 bg-white p-6 shadow-lg dark:border-gray-700 dark:bg-gray-800">

          <h2 className="mb-4 text-xl font-bold text-black dark:text-white">

            {editingCustomer
              ? "Edit Customer"
              : "Add Customer"}

          </h2>


          <Input
            placeholder="Enter Name"
            className="mb-3"
            value={name}
            onChange={(e) =>
              setName(e.target.value)
            }
          />


          <Input
            placeholder="Enter Email"
            className="mb-3"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
          />


          <Input
            placeholder="Enter Phone"
            className="mb-3"
            value={phone}
            onChange={(e) =>
              setPhone(e.target.value)
            }
          />


          <div className="flex justify-end gap-3">

            <Button
              title="Cancel"
              className="bg-gray-500 hover:bg-gray-600"
              onClick={() => {
                setShowModal(false);
                setEditingCustomer(null);
              }}
            />

            <Button
              title={
                editingCustomer
                  ? "Update"
                  : "Save"
              }
              onClick={
                editingCustomer
                  ? updateCustomer
                  : saveCustomer
              }
            />

          </div>

        </div>

      )}


      {/* CUSTOMER TABLE */}

      <CustomerTable
        customers={currentCustomers}
        onDelete={deleteCustomer}
        onEdit={editCustomer}
      />


      {/* PAGINATION */}

      <div className="mt-6 flex items-center justify-center gap-4">

        <button
          className="rounded border border-gray-300 px-4 py-2 text-black hover:bg-gray-100 disabled:opacity-50 dark:border-gray-600 dark:text-white dark:hover:bg-gray-700"
          onClick={() =>
            setCurrentPage(
              currentPage - 1
            )
          }
          disabled={currentPage === 1}
        >
          Previous
        </button>


        <span className="text-black dark:text-white">
          Page {currentPage} of{" "}
          {totalPages || 1}
        </span>


        <button
          className="rounded border border-gray-300 px-4 py-2 text-black hover:bg-gray-100 disabled:opacity-50 dark:border-gray-600 dark:text-white dark:hover:bg-gray-700"
          onClick={() =>
            setCurrentPage(
              currentPage + 1
            )
          }
          disabled={
            currentPage === totalPages ||
            totalPages === 0
          }
        >
          Next
        </button>

      </div>

    </div>
  );
}

export default Customers;