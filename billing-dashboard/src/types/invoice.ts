export interface Invoice {
  id: string;
  customer: string;
  amount: number;
  dueDate: string;
  status: "Paid" | "Pending";
}