import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { CEODashboard } from './components/Modules/CEODashboard';
import { Procurement } from './components/Modules/Procurement';
import { Inventory } from './components/Modules/Inventory';
import { Production } from './components/Modules/Production';
import { QualityControl } from './components/Modules/QualityControl';
import { Outsourcing } from './components/Modules/Outsourcing';
import { PackingDispatch } from './components/Modules/PackingDispatch';
import { Distribution } from './components/Modules/Distribution';
import { RetailPOS } from './components/Modules/RetailPOS';
import { CustomerPortal } from './components/Modules/CustomerPortal';
import { SystemInfo } from './components/Modules/SystemInfo';
import { GeminiAssistant } from './components/GeminiAssistant';
import { ModuleType } from './types';

export default function App() {
  const [currentModule, setCurrentModule] = useState<ModuleType>(ModuleType.DASHBOARD);

  const renderModule = () => {
    switch (currentModule) {
      case ModuleType.DASHBOARD: return <CEODashboard />;
      case ModuleType.PROCUREMENT: return <Procurement />;
      case ModuleType.INVENTORY: return <Inventory />;
      case ModuleType.PRODUCTION: return <Production />;
      case ModuleType.OUTSOURCING: return <Outsourcing />;
      case ModuleType.QUALITY_CONTROL: return <QualityControl />;
      case ModuleType.PACKING_DISPATCH: return <PackingDispatch />;
      case ModuleType.DISTRIBUTION: return <Distribution />;
      case ModuleType.RETAIL_POS: return <RetailPOS />;
      case ModuleType.CUSTOMER_APP: return <CustomerPortal />;
      case ModuleType.SYSTEM_INFO: return <SystemInfo />;
      default: return <CEODashboard />;
    }
  };

  return (
    <div className="flex h-screen bg-slate-50">
      <Sidebar currentModule={currentModule} setModule={setCurrentModule} />
      <main className="flex-1 ml-64 h-full overflow-y-auto">
        {renderModule()}
      </main>
      <GeminiAssistant />
    </div>
  );
}
