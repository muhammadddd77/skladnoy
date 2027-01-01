export type List<T> = { items: T[]; nextCursor: string | null };
export type Ref = { id: string; name: string };
export type QtyItem = { productId: string; quantity: number };

export type Role = "ADMIN" | "CASHIER";
export type User = { id: string; name: string; login: string; role: Role; shop: Ref | null };
export type Tokens = { accessToken: string; refreshToken: string };
export type AuthResponse = Tokens & { user: User };

export type ProductInput = {
  name: string;
  color?: string;
  wholesalePrice: number;
  retailPrice: number;
};

export type Product = {
  id: string;
  code: string;
  name: string;
  color: string | null;
  wholesalePrice: number;
  retailPrice: number;
  warehouseQty: number;
  shopsQty: number;
  lastUnitCost: number | null;
};

export type Batch = {
  id: string;
  number: string;
  date: string;
  product: Ref;
  quantity: number;
  warehouseQty: number;
  purchasePrice: number;
  unitCost: number;
};

export type ProductDetails = Product & {
  batches: Batch[];
  shops: { shop: Ref; quantity: number }[];
};

export type Movement = {
  id: string;
  createdAt: string;
  type: "RECEIPT" | "TRANSFER" | "ORDER" | "SALE" | "RETURN";
  batchNumber: string;
  from: string | null;
  to: string | null;
  quantity: number;
};

export type ReceiptInput = {
  date: string;
  items: { productId: string; quantity: number; purchasePrice: number }[];
  expenses: { name: string; amount: number }[];
};

export type Receipt = {
  id: string;
  number: string;
  date: string;
  itemsCount: number;
  purchaseTotal: number;
  expenseTotal: number;
  total: number;
};

export type ReceiptDetails = Receipt & {
  batches: Batch[];
  expenses: { name: string; amount: number }[];
};

export type Shop = {
  id: string;
  name: string;
  address: string | null;
  stockQty: number;
  monthIncome: number;
};

export type Cashier = { id: string; name: string; login: string; shop: Ref; isActive: boolean };
export type ShopInput = { name: string; address?: string };
export type CashierInput = { name: string; login: string; password: string; shopId: string };
export type CashierPatch = { name?: string; password?: string; shopId?: string; isActive?: boolean };

export type Shipment = {
  id: string;
  number: string;
  type: "TRANSFER" | "ORDER";
  createdAt: string;
  recipient: Ref;
  itemsCount: number;
  total: number;
};

export type Line = { product: Ref; quantity: number; price: number; sum: number };
export type ShipmentDetails = Shipment & { items: Line[]; orderId: string | null };

export type WholesalerInput = {
  name: string;
  phone: string;
  shopName?: string;
  city?: string;
  address?: string;
};

export type Wholesaler = {
  id: string;
  name: string;
  phone: string;
  shopName: string | null;
  city: string | null;
  address: string | null;
  shippedTotal: number;
  paidTotal: number;
  debt: number;
  ordersCount: number;
};

export type Payment = { id: string; amount: number; createdAt: string };

export type OrderLinkInput = {
  wholesalerId?: string;
  expiresAt?: string;
  items: { productId: string; price: number }[];
};

export type LinkStatus = "ACTIVE" | "EXPIRED" | "DISABLED";

export type OrderLink = {
  id: string;
  token: string;
  wholesaler: Ref | null;
  itemsCount: number;
  expiresAt: string | null;
  status: LinkStatus;
  createdAt: string;
};

export type PublicLink = {
  expiresAt: string | null;
  items: { productId: string; name: string; color: string | null; price: number }[];
};

export type PublicOrderInput = { name: string; phone: string; items: QtyItem[] };
export type PublicOrder = { number: string; total: number; items: Line[] };
export type OrderStatus = "NEW" | "SHIPPED" | "COMPLETED" | "CANCELLED";

export type Order = {
  id: string;
  number: string;
  status: OrderStatus;
  createdAt: string;
  wholesaler: Ref;
  contactName: string;
  contactPhone: string;
  itemsCount: number;
  total: number;
};

export type OrderDetails = Order & {
  items: (Line & { warehouseQty: number })[];
  shipment: { id: string; number: string } | null;
};

export type PosProduct = {
  id: string;
  code: string;
  name: string;
  color: string | null;
  quantity: number;
  price: number;
};

export type SaleItem = Line & { id: string; returnableQty: number };

export type Sale = {
  id: string;
  createdAt: string;
  total: number;
  items: SaleItem[];
};

export type Day = { date: string; shops: number; wholesale: number };

export type Dashboard = {
  month: string;
  income: { total: number; shops: number; wholesale: number };
  expenses: { total: number; purchases: number; receiptExpenses: number };
  balance: number;
  profit: number;
  debt: { total: number; debtorsCount: number };
  incomeByDay: Day[];
  topProducts: { product: Ref; quantity: number; sum: number }[];
  newOrdersCount: number;
  pendingReturnsCount: number;
};

export type ReturnStatus = "PENDING" | "APPROVED" | "REJECTED";

export type ReturnRequest = {
  id: string;
  createdAt: string;
  product: Ref;
  quantity: number;
  reason: string;
  sum: number;
  status: ReturnStatus;
  cashier: Ref;
  shop: Ref;
};

export type ApiError = { error: { code: string; message: string; details?: unknown } };

export type Shortage = { productId: string; available: number };
export type Answer<T> = { data?: T; error?: string; code?: string; details?: unknown };
