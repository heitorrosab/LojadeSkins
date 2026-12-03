const CUSTOMERS_KEY = "lojaSkinsClientesDemo";
const CURRENT_CUSTOMER_KEY = "lojaSkinsClienteDemoAtual";

function readCustomers() {
  try {
    const customers = JSON.parse(localStorage.getItem(CUSTOMERS_KEY) || "[]");
    return Array.isArray(customers) ? customers : [];
  } catch {
    return [];
  }
}

export function getDemoCustomer() {
  try {
    const customer = JSON.parse(localStorage.getItem(CURRENT_CUSTOMER_KEY) || "null");
    return customer && typeof customer.name === "string" && typeof customer.email === "string"
      ? customer
      : null;
  } catch {
    return null;
  }
}

export function enterDemoCustomer(name, email) {
  const normalizedName = name.trim();
  const normalizedEmail = email.trim().toLocaleLowerCase("en-US");
  if (!normalizedName || !normalizedEmail.includes("@")) {
    throw new Error("Informe um nome e um e-mail válido.");
  }

  const customers = readCustomers();
  const existingCustomer = customers.find(customer => customer.email === normalizedEmail);
  const customer = existingCustomer || {
    id: globalThis.crypto.randomUUID(),
    name: normalizedName,
    email: normalizedEmail,
    createdAt: new Date().toISOString()
  };

  if (!existingCustomer) {
    localStorage.setItem(CUSTOMERS_KEY, JSON.stringify([...customers, customer]));
  }
  localStorage.setItem(CURRENT_CUSTOMER_KEY, JSON.stringify(customer));
  return customer;
}

export function leaveDemoCustomer() {
  localStorage.removeItem(CURRENT_CUSTOMER_KEY);
}
