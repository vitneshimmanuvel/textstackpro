export enum ModuleType {
  DASHBOARD = 'DASHBOARD',
  PROCUREMENT = 'PROCUREMENT',
  INVENTORY = 'INVENTORY',
  PRODUCTION = 'PRODUCTION',
  OUTSOURCING = 'OUTSOURCING',
  QUALITY_CONTROL = 'QUALITY_CONTROL',
  PACKING_DISPATCH = 'PACKING_DISPATCH',
  DISTRIBUTION = 'DISTRIBUTION',
  RETAIL_POS = 'RETAIL_POS',
  CUSTOMER_APP = 'CUSTOMER_APP',
  SYSTEM_INFO = 'SYSTEM_INFO' // For Pain Points & Flowchart
}

export interface Loom {
  id: string;
  name: string;
  rpm: number;
  efficiency: number;
  status: 'RUNNING' | 'STOPPED' | 'MAINTENANCE';
  currentFabric: string;
  lastStopReason?: string;
  temperature: number; // IoT
}

export interface Defect {
  id: string;
  type: string;
  location: string;
  severity: 'LOW' | 'MEDIUM' | 'HIGH';
  imageUrl?: string;
  timestamp: number;
}

export interface Order {
  id: string;
  customer: string;
  status: 'Pending' | 'Processing' | 'Shipped' | 'Delivered';
  amount: number;
  items: number;
}

export interface YarnStock {
  lotNo: string;
  type: string;
  quantity: number; // kg
  supplier: string;
  inwardDate: string;
}

export interface JobCard {
  id: string;
  vendor: string;
  process: 'Dyeing' | 'Printing' | 'Embroidery';
  batchId: string;
  quantity: number;
  status: 'Issued' | 'In Process' | 'Completed' | 'Returned';
  expectedDate: string;
}

export interface Bale {
  baleId: string;
  orderId: string;
  weight: number;
  grade: 'A' | 'B';
  qrCodeData: string;
  status: 'Packed' | 'Dispatched' | 'Delivered';
}

export interface RetailProduct {
  id: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  image: string;
}

export interface CartItem extends RetailProduct {
  qty: number;
}