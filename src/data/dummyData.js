export const DUMMY_CATEGORIES = [
  {
    id: 1,
    name: "Electronics",
    description: "Gadgets and electronic items",
    createdAt: "2024-01-01",
  },
  {
    id: 2,
    name: "Furniture",
    description: "Office and home furniture",
    createdAt: "2024-01-02",
  },
  {
    id: 3,
    name: "Stationery",
    description: "Office supplies",
    createdAt: "2024-01-03",
  },
  {
    id: 4,
    name: "Clothing",
    description: "Apparel and accessories",
    createdAt: "2024-01-04",
  },
];

export const DUMMY_PRODUCTS = [
  {
    id: 1,
    name: "Laptop Pro",
    categoryId: 1,
    price: 1200,
    stock: 45,
    status: "In Stock",
  },
  {
    id: 2,
    name: "Office Chair",
    categoryId: 2,
    price: 150,
    stock: 12,
    status: "Low Stock",
  },
  {
    id: 3,
    name: "Wireless Mouse",
    categoryId: 1,
    price: 25,
    stock: 150,
    status: "In Stock",
  },
  {
    id: 4,
    name: "Mechanical Keyboard",
    categoryId: 1,
    price: 80,
    stock: 5,
    status: "Low Stock",
  },
  {
    id: 5,
    name: "Desk Desk",
    categoryId: 2,
    price: 300,
    stock: 0,
    status: "Out of Stock",
  },
];

export const DUMMY_STOCK_MOVEMENTS = [
  {
    id: 1,
    productId: 1,
    type: "Stock In",
    quantity: 50,
    date: "2024-01-05T10:00:00Z",
    note: "Initial stock",
  },
  {
    id: 2,
    productId: 1,
    type: "Stock Out",
    quantity: 5,
    date: "2024-01-06T14:30:00Z",
    note: "Sale to Customer A",
  },
  {
    id: 3,
    productId: 2,
    type: "Stock In",
    quantity: 20,
    date: "2024-01-07T09:15:00Z",
    note: "Restock",
  },
  {
    id: 4,
    productId: 5,
    type: "Stock Out",
    quantity: 10,
    date: "2024-01-08T16:00:00Z",
    note: "Clearance",
  },
];

export const DUMMY_USERS = [
  {
    id: 1,
    name: "Admin User",
    email: "admin@erp.com",
    role: "Admin",
    status: "Active",
  },
  {
    id: 2,
    name: "Staff User",
    email: "staff@erp.com",
    role: "Staff",
    status: "Active",
  },
  {
    id: 3,
    name: "Manager Doe",
    email: "manager@erp.com",
    role: "Staff",
    status: "Inactive",
  },
];
