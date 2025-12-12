import React from 'react';
import { 
  LayoutDashboard, ShoppingCart, Package, Factory, 
  Settings, Truck, Barcode, UserCheck, Smartphone, Info
} from 'lucide-react';
import { ModuleType } from '../types';

interface SidebarProps {
  currentModule: ModuleType;
  setModule: (m: ModuleType) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentModule, setModule }) => {
  const menuItems = [
    { id: ModuleType.DASHBOARD, label: 'CEO Dashboard', icon: LayoutDashboard },
    { id: ModuleType.PROCUREMENT, label: 'Procurement', icon: ShoppingCart },
    { id: ModuleType.INVENTORY, label: 'Inventory (Raw)', icon: Package },
    { id: ModuleType.PRODUCTION, label: 'Production (IoT)', icon: Factory },
    { id: ModuleType.QUALITY_CONTROL, label: 'Quality Control', icon: UserCheck },
    { id: ModuleType.OUTSOURCING, label: 'Outsourcing', icon: Settings },
    { id: ModuleType.PACKING_DISPATCH, label: 'Packing & Dispatch', icon: Truck },
    { id: ModuleType.DISTRIBUTION, label: 'Distribution (Maps)', icon: Truck }, // Using Truck as placeholder, ideally Map
    { id: ModuleType.RETAIL_POS, label: 'Retail POS', icon: Barcode },
    { id: ModuleType.CUSTOMER_APP, label: 'Customer App', icon: Smartphone },
    { id: ModuleType.SYSTEM_INFO, label: 'System Info & Flow', icon: Info },
  ];

  return (
    <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col h-screen fixed left-0 top-0 overflow-y-auto">
      <div className="p-6 border-b border-slate-800">
        <h1 className="text-xl font-bold text-white tracking-tight">TexTrack<span className="text-blue-500">Pro</span></h1>
        <p className="text-xs text-slate-500 mt-1">End-to-End Textile Sol.</p>
      </div>
      
      <nav className="flex-1 p-4 space-y-1">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentModule === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setModule(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
                isActive 
                  ? 'bg-blue-600 text-white' 
                  : 'hover:bg-slate-800 text-slate-400'
              }`}
            >
              <Icon size={18} />
              {item.label}
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-800">
        <div className="bg-slate-800 rounded-lg p-3 text-xs">
          <p className="text-slate-400 mb-1">Status</p>
          <div className="flex items-center gap-2 text-green-400">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
            Systems Operational
          </div>
        </div>
      </div>
    </aside>
  );
};
