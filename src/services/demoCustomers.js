const CUSTOMERS_KEY = "lojaSkinsClientesDemo";
const CURRENT_CUSTOMER_KEY = "lojaSkinsClienteDemoAtual";

function readCustomers() {
  try {
    const customers = JSON.parse(localStorage.getItem(CUSTOMERS_KEY) || "[]");
    return Array.isArray(customers)
      ? customers.filter(customer => customer && typeof customer.name === "string" && typeof customer.email === "string")
      : [];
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

function normalizeEmail(email) {
  const normalizedEmail = email.trim().toLocaleLowerCase("en-US");
  if (!normalizedEmail.includes("@")) {
    throw new Error("Informe um e-mail válido.");
  }
  return normalizedEmail;
}

export function enterDemoCustomer(email) {
  const normalizedEmail = normalizeEmail(email);
  const customer = readCustomers().find(item => item.email === normalizedEmail);
  if (!customer) {
    throw new Error("Não encontramos esse e-mail. Cadastre-se para continuar.");
  }

  localStorage.setItem(CURRENT_CUSTOMER_KEY, JSON.stringify(customer));
  return customer;
}

export function registerDemoCustomer(name, email) {
  const normalizedName = name.trim();
  const normalizedEmail = normalizeEmail(email);
  if (!normalizedName) {
    throw new Error("Informe um nome e um e-mail válido.");
  }

  const customers = readCustomers();
  if (customers.some(customer => customer.email === normalizedEmail)) {
    throw new Error("Este e-mail já está cadastrado. Entre com ele ou use outro.");
  }

  const customer = {
    id: globalThis.crypto.randomUUID(),
    name: normalizedName,
    email: normalizedEmail,
    createdAt: new Date().toISOString()
  };

  localStorage.setItem(CUSTOMERS_KEY, JSON.stringify([...customers, customer]));
  localStorage.setItem(CURRENT_CUSTOMER_KEY, JSON.stringify(customer));
  return customer;
}

export function leaveDemoCustomer() {
  localStorage.removeItem(CURRENT_CUSTOMER_KEY);
}
