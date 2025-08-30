import React from 'react';
import { motion } from 'framer-motion';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { riskData } from '../data/mockData';

interface RiskComplianceChartProps {
  delay?: number;
}

const RiskComplianceChart: React.FC<RiskComplianceChartProps> = ({ delay = 0 }) => {
  return (
    <motion.div 
      className="bg-white rounded-xl shadow-md p-6 h-full"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
    >
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-bold text-gray-800">Évolution Risques et Conformité</h3>
        <div className="flex space-x-2">
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-3 py-1 text-xs bg-blue-50 text-blue-700 rounded-full"
          >
            Année
          </motion.button>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-3 py-1 text-xs bg-gray-100 text-gray-600 rounded-full"
          >
            Semestre
          </motion.button>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-3 py-1 text-xs bg-gray-100 text-gray-600 rounded-full"
          >
            Trimestre
          </motion.button>
        </div>
      </div>
      
      <div className="h-[300px] mt-4">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={riskData}
            margin={{
              top: 5,
              right: 5,
              left: -15,
              bottom: 5,
            }}
          >
            <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
            <XAxis 
              dataKey="month" 
              tick={{ fill: '#6B7280', fontSize: 12 }}
              tickLine={false}
              axisLine={{ stroke: '#E5E7EB' }}
            />
            <YAxis 
              tick={{ fill: '#6B7280', fontSize: 12 }}
              tickLine={false}
              axisLine={{ stroke: '#E5E7EB' }}
              domain={[0, 100]}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'white', 
                borderColor: '#E5E7EB',
                borderRadius: '0.5rem',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)'
              }}
              formatter={(value) => [`${value}%`, undefined]}
            />
            <Legend wrapperStyle={{ paddingTop: '10px' }} />
            <Line 
              type="monotone" 
              dataKey="risques" 
              name="Risques identifiés" 
              stroke="#FF5252" 
              activeDot={{ r: 6 }} 
              strokeWidth={2}
              dot={{ stroke: '#FF5252', strokeWidth: 2, r: 4, fill: 'white' }}
              animationDuration={1500}
              animationEasing="ease-in-out"
            />
            <Line 
              type="monotone" 
              dataKey="conformité" 
              name="Score de conformité" 
              stroke="#2E7D32" 
              activeDot={{ r: 6 }} 
              strokeWidth={2}
              dot={{ stroke: '#2E7D32', strokeWidth: 2, r: 4, fill: 'white' }}
              animationDuration={1500}
              animationEasing="ease-in-out"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
      
      <div className="mt-4 flex justify-between text-sm text-gray-500">
        <div className="flex items-center">
          <div className="h-3 w-3 bg-red-500 rounded-full mr-1"></div>
          <span>Risques (nombre)</span>
        </div>
        <div className="flex items-center">
          <div className="h-3 w-3 bg-green-700 rounded-full mr-1"></div>
          <span>Conformité (%)</span>
        </div>
      </div>
    </motion.div>
  );
};

export default RiskComplianceChart;
