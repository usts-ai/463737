import React from 'react';
import { motion } from 'framer-motion';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend } from 'recharts';
import { complianceStatuses } from '../data/mockData';

interface ComplianceStatusProps {
  delay?: number;
}

const COLORS = ['#66BB6A', '#FFA726', '#FF5252'];

const ComplianceStatus: React.FC<ComplianceStatusProps> = ({ delay = 0 }) => {
  return (
    <motion.div 
      className="bg-white rounded-xl shadow-md p-6 h-full"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
    >
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-bold text-gray-800">Statut de Conformité</h3>
        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="p-1 rounded hover:bg-gray-100"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
          </svg>
        </motion.button>
      </div>
      
      <div className="h-[200px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={complianceStatuses}
              cx="50%"
              cy="50%"
              outerRadius={80}
              innerRadius={50}
              fill="#8884d8"
              dataKey="value"
              animationDuration={1500}
              animationEasing="ease-in-out"
              startAngle={90}
              endAngle={-270}
            >
              {complianceStatuses.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Legend 
              layout="horizontal" 
              verticalAlign="bottom" 
              align="center"
              formatter={(value) => <span className="text-sm text-gray-700">{value}</span>}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
      
      <div className="mt-4">
        <div className="flex justify-between items-center">
          <span className="text-sm font-medium text-gray-600">Score global</span>
          <span className="text-lg font-bold text-green-600">68%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2.5 mt-2">
          <motion.div 
            className="bg-green-600 h-2.5 rounded-full" 
            initial={{ width: 0 }}
            animate={{ width: '68%' }}
            transition={{ duration: 1, delay: delay + 0.5 }}
          />
        </div>
      </div>
      
      <div className="mt-4 grid grid-cols-1 gap-2">
        {complianceStatuses.map((status, index) => (
          <div key={status.name} className="flex items-center justify-between">
            <div className="flex items-center">
              <div className="h-3 w-3 rounded-full mr-2" style={{ backgroundColor: COLORS[index] }}></div>
              <span className="text-sm text-gray-600">{status.name}</span>
            </div>
            <span className="text-sm font-semibold">{status.value}%</span>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default ComplianceStatus;
