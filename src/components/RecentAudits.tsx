import React from 'react';
import { motion } from 'framer-motion';
import { recentAudits } from '../data/mockData';

interface RecentAuditsProps {
  delay?: number;
}

const RecentAudits: React.FC<RecentAuditsProps> = ({ delay = 0 }) => {
  return (
    <motion.div 
      className="bg-white rounded-xl shadow-md p-6 h-full"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
    >
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-bold text-gray-800">Audits Récents</h3>
        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="px-3 py-1 text-xs font-medium text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-lg transition duration-150 ease-in-out"
        >
          Voir tout
        </motion.button>
      </div>
      
      <div className="space-y-4 overflow-y-auto max-h-[350px] pr-2">
        {recentAudits.map((audit, index) => (
          <motion.div 
            key={audit.id}
            className="p-4 border border-gray-100 rounded-lg hover:border-blue-200 transition-colors duration-200 bg-white"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: delay + index * 0.1 }}
            whileHover={{ backgroundColor: '#F9FAFB', scale: 1.01 }}
          >
            <div className="flex items-center justify-between">
              <h4 className="font-medium text-gray-800">{audit.title}</h4>
              <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                audit.status === 'Terminé' ? 'bg-green-100 text-green-800' :
                audit.status === 'En cours' ? 'bg-blue-100 text-blue-800' :
                'bg-yellow-100 text-yellow-800'
              }`}>
                {audit.status}
              </span>
            </div>
            
            <div className="mt-2 flex flex-wrap items-center text-sm text-gray-500">
              <div className="mr-4 flex items-center mb-1">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <span>{audit.date}</span>
              </div>
              <div className="mr-4 flex items-center mb-1">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
                <span>{audit.department}</span>
              </div>
              <div className="flex items-center mb-1">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
                <span>{audit.recommandations} recommandations</span>
              </div>
            </div>
            
            <div className="mt-3 flex">
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="text-sm text-blue-600 hover:text-blue-800 font-medium mr-4"
              >
                Voir détails
              </motion.button>
              {audit.status === 'Terminé' && (
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="text-sm text-gray-600 hover:text-gray-800 font-medium"
                >
                  Télécharger rapport
                </motion.button>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default RecentAudits;
