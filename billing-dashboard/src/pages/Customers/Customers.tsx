import { useState } from "react";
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
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 5;
  const [editingCustomer, setEditingCustomer] =
    useState<Customer | null>(null);

  const [customers, setCustomers] = useState<Customer[]>([
    {
      id: 1,
      name: "Ravina",
      email: "ravina@gmail.com",
      phone: "9876543210",
      status: "Active",
    },
    {
      id: 2,
      name: "Arun",
      email: "arun@gmail.com",
      phone: "9876543211",
      status: "Inactive",
    },
    {
      id: 3,
      name: "Prakash",
      email: "prakash@gmail.com",
      phone: "9876543212",
      status: "Active",
    },
    {
      id: 4,
      name: "Sindhu",
      email: "sindhu@gmail.com",
      phone: "9876543213",
      status: "Active",
    },
    {
      id: 5,
      name: "Sarvesh",
      email: "divya@gmail.com",
      phone: "9876543214",
      status: "Inactive",
    },
    {
      id: 6,
      name: "Pavitha",
      email: "pavitha@gmail.com",
      phone: "9876543215",
      status: "Active",
    },
    {
      id: 7,
      name: "Raj",
      email: "raj@gmail.com",
      phone: "9876543216",
      status: "Active",
    },
    {
      id: 8,
      name: "Vijay",
      email: "vijay@gmail.com",
      phone: "9876543217",
      status: "Inactive",
    },
    {
      id: 9,
      name: "Keerthi",
      email: "keerthi@gmail.com",
      phone: "9876543218",
      status: "Active",
    },
    {
      id: 10,
      name: "Ajith",
      email: "ajith@gmail.com",
      phone: "9876543219",
      status: "Active",
    },
  ])

  const filteredCustomers = customers
    .filter((customer) =>
      customer.name.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => {
      if (sortOrder === "asc") {
        return a.name.localeCompare(b.name);
      }

      return b.name.localeCompare(a.name);
    });

  const indexOfLastCustomer = currentPage * rowsPerPage;
  const indexOfFirstCustomer = indexOfLastCustomer - rowsPerPage;

  const currentCustomers = filteredCustomers.slice(
    indexOfFirstCustomer,
    indexOfLastCustomer
  );
  const totalPages = Math.ceil(filteredCustomers.length / rowsPerPage);
  const saveCustomer = () => {
    const newCustomer: Customer = {
      id: customers.length + 1,
      name,
      email,
      phone,
      status: "Active",
    };

    setCustomers([...customers, newCustomer]);

    setName("");
    setEmail("");
    setPhone("");

    setShowModal(false);
  };
  const deleteCustomer = (id: number) => {
    const updatedCustomers = customers.filter(
      (customer) => customer.id !== id
    );

    setCustomers(updatedCustomers);
  };


  const editCustomer = (customer: Customer) => {
    setEditingCustomer(customer);

    setName(customer.name);
    setEmail(customer.email);
    setPhone(customer.phone);

    setShowModal(true);
  };


  const updateCustomer = () => {
    if (!editingCustomer) return;

    const updatedCustomers = customers.map((customer) =>
      customer.id === editingCustomer.id
        ? {
          ...customer,
          name,
          email,
          phone,
        }
        : customer
    );

    setCustomers(updatedCustomers);

    setEditingCustomer(null);
    setName("");
    setEmail("");
    setPhone("");
    setShowModal(false);
  };
  const exportToExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(customers);

    const workbook = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(
      workbook,
      worksheet,
      "Customers"
    );

    XLSX.writeFile(workbook, "Customers.xlsx");
  };

  const exportToPDF = () => {
    const doc = new jsPDF();

    doc.setFontSize(18);
    doc.text("Billing Dashboard", 14, 15);

    doc.setFontSize(14);
    doc.text("Customer Report", 14, 25);

    autoTable(doc, {
      startY: 35,
      head: [["ID", "Name", "Email", "Phone"]],
      body: filteredCustomers.map((customer) => [
        customer.id,
        customer.name,
        customer.email,
        customer.phone,
      ]),
    });

    doc.save("Customers.pdf");
  };
  return (
    <div className="p-6">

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
            onClick={() => setShowModal(true)}
          />
        </div>
      </div>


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



      {showModal && (
        <div className="mb-6 rounded-lg border border-gray-300 bg-white p-6 shadow-lg dark:border-gray-700 dark:bg-gray-800">

          <h2 className="mb-4 text-xl font-bold text-black dark:text-white">
            {editingCustomer ? "Edit Customer" : "Add Customer"}
          </h2>

          <Input
            placeholder="Enter Name"
            className="mb-3"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <Input
            placeholder="Enter Email"
            className="mb-3"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <Input
            placeholder="Enter Phone"
            className="mb-3"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
          <div className="flex justify-end gap-3">

            <Button
              title="Cancel"
              className="bg-gray-500 hover:bg-gray-600"
              onClick={() => setShowModal(false)}
            />

            <Button
              title={editingCustomer ? "Update" : "Save"}
              onClick={editingCustomer ? updateCustomer : saveCustomer}
            />

          </div>

        </div>
      )}


      <CustomerTable
        customers={currentCustomers}
        onDelete={deleteCustomer}
        onEdit={editCustomer}
      />

      <div className="mt-6 flex items-center justify-center gap-4">
        <button  className="rounded border border-gray-300 px-4 py-2 text-black hover:bg-gray-100 disabled:opacity-50 dark:border-gray-600 dark:text-white dark:hover:bg-gray-700"
          onClick={() => setCurrentPage(currentPage - 1)}
          disabled={currentPage === 1}
        >
          Previous
        </button>

       <span className="text-black dark:text-white">
          Page {currentPage} of {totalPages}
        </span>

        <button
          onClick={() => setCurrentPage(currentPage + 1)}
          disabled={currentPage === totalPages}
        >
          Next
        </button>
      </div>

    </div>
  );
}

export default Customers;