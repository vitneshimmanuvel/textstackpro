import React from 'react';
import { Calendar, MoreHorizontal, User, CheckCircle, Clock } from 'lucide-react';
import { JobCard } from '../../types';

const JOB_CARDS: JobCard[] = [
    { id: 'JC-101', vendor: 'Star Dyeing Works', process: 'Dyeing', batchId: 'B-992', quantity: 1200, status: 'In Process', expectedDate: '2024-10-28' },
    { id: 'JC-102', vendor: 'Elite Prints', process: 'Printing', batchId: 'B-995', quantity: 800, status: 'Issued', expectedDate: '2024-10-30' },
    { id: 'JC-099', vendor: 'Star Dyeing Works', process: 'Dyeing', batchId: 'B-988', quantity: 1500, status: 'Completed', expectedDate: '2024-10-25' },
    { id: 'JC-104', vendor: 'Creative Threads', process: 'Embroidery', batchId: 'B-1001', quantity: 300, status: 'In Process', expectedDate: '2024-11-02' },
];

export const Outsourcing: React.FC = () => {
  return (
    <div className="p-6 space-y-6 h-full flex flex-col">
      <header className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Job Work & Outsourcing</h2>
          <p className="text-slate-500">Track external processing vendors</p>
        </div>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700">
            + Issue New Job Card
        </button>
      </header>

      {/* Kanban Board */}
      <div className="flex-1 overflow-x-auto">
        <div className="flex gap-6 min-w-[1000px] h-full pb-4">
            
            {/* Column: Issued */}
            <div className="flex-1 bg-slate-100 rounded-xl p-4 flex flex-col gap-4">
                <div className="flex justify-between items-center text-slate-600 font-bold mb-2">
                    <span>Issued</span>
                    <span className="bg-white px-2 py-0.5 rounded-full text-xs shadow-sm">1</span>
                </div>
                {JOB_CARDS.filter(j => j.status === 'Issued').map(card => (
                    <JobCardItem key={card.id} card={card} color="border-l-blue-500" />
                ))}
            </div>

            {/* Column: In Process */}
            <div className="flex-1 bg-blue-50 rounded-xl p-4 flex flex-col gap-4">
                <div className="flex justify-between items-center text-blue-800 font-bold mb-2">
                    <span className="flex items-center gap-2"><Clock size={16}/> In Process</span>
                    <span className="bg-white px-2 py-0.5 rounded-full text-xs shadow-sm">2</span>
                </div>
                {JOB_CARDS.filter(j => j.status === 'In Process').map(card => (
                    <JobCardItem key={card.id} card={card} color="border-l-orange-500" />
                ))}
            </div>

            {/* Column: Completed */}
            <div className="flex-1 bg-green-50 rounded-xl p-4 flex flex-col gap-4">
                <div className="flex justify-between items-center text-green-800 font-bold mb-2">
                    <span className="flex items-center gap-2"><CheckCircle size={16}/> Completed / Received</span>
                    <span className="bg-white px-2 py-0.5 rounded-full text-xs shadow-sm">1</span>
                </div>
                {JOB_CARDS.filter(j => j.status === 'Completed').map(card => (
                    <JobCardItem key={card.id} card={card} color="border-l-green-500" />
                ))}
            </div>

        </div>
      </div>
    </div>
  );
};

const JobCardItem: React.FC<{ card: JobCard; color: string }> = ({ card, color }) => (
    <div className={`bg-white p-4 rounded-lg shadow-sm border border-slate-200 border-l-4 ${color} hover:shadow-md transition-shadow cursor-grab active:cursor-grabbing`}>
        <div className="flex justify-between items-start mb-2">
            <span className="font-mono text-xs text-slate-400 font-bold">{card.id}</span>
            <button className="text-slate-400 hover:text-slate-600"><MoreHorizontal size={16}/></button>
        </div>
        <h4 className="font-bold text-slate-800">{card.process}</h4>
        <p className="text-sm text-slate-500 mb-3">Batch: {card.batchId}</p>
        
        <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
            <User size={12}/> {card.vendor}
        </div>
        <div className="flex items-center gap-2 text-xs text-slate-500">
            <Calendar size={12}/> Due: {card.expectedDate}
        </div>
        
        <div className="mt-3 pt-3 border-t border-slate-100 flex justify-between items-center">
            <span className="text-xs font-bold bg-slate-100 px-2 py-1 rounded">{card.quantity} m</span>
        </div>
    </div>
);
