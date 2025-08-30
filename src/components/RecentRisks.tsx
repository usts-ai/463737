import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { recentRisks } from '../data/mockData';

interface RecentRisksProps {
  delay?: number;
}

const RecentRisks: React.FC<RecentRisksProps> = ({ delay = 0 }) => {
  const [expandedId, setExpandedId] = useState<number | null>(null);

  return (
    <motion.div 
      className="bg-white rounded-xl shadow-md p-6 h-full"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
    >
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-bold text-gray-800">Risques Récents</h3>
        <div className="flex space-x-2">
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-3 py-1 text-xs font-medium text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-lg transition duration-150 ease-in-out"
          >
            Ajouter un risque
          </motion.button>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-3 py-1 text-xs font-medium text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-lg transition duration-150 ease-in-out"
          >
            Voir tout
          </motion.button>
        </div>
      </div>
      
      <div className="space-y-4 overflow-y-auto max-h-[350px] pr-2">
        {recentRisks.map((risk, index) => (
          <motion.div 
            key={risk.id}
            className="border border-gray-100 rounded-lg overflow-hidden"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: delay + index * 0.1 }}
            whileHover={{ boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
          >
            <div 
              className="p-4 cursor-pointer bg-white hover:bg-gray-50 transition-colors duration-200"
              onClick={() => setExpandedId(expandedId === risk.id ? null : risk.id)}
            >
              <div className="flex items-center justify-between">
                <h4 className="font-medium text-gray-800 flex items-center">
                  <div className={`w-2 h-2 rounded-full mr-2 ${
                    risk.niveau === 'Critique' ? 'bg-red-500' : 
                    risk.niveau === 'Élevé' ? 'bg-orange-500' : 
                    risk.niveau === 'Moyen' ? 'bg-yellow-500' : 
                    'bg-green-500'
                  }`}></div>
                  {risk.title}
                </h4>
                <div className="flex items-center">
                  <span className={`px-2 py-1 text-xs font-medium rounded-full mr-2 ${
                    risk.niveau === 'Critique' ? 'bg-red-100 text-red-800' :
                    risk.niveau === 'Élevé' ? 'bg-orange-100 text-orange-800' :
                    risk.niveau === 'Moyen' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-green-100 text-green-800'
                  }`}>
                    {risk.niveau}
                  </span>
                  <svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    className={`h-4 w-4 text-gray-500 transition-transform ${expandedId === risk.id ? 'transform rotate-180' : ''}`} 
                    fill="none" 
                    viewBox="0 0 24 24" 
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
              
              <div className="mt-2 flex flex-wrap items-center text-sm text-gray-500">
                <div className="mr-4 flex items-center mb-1">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <span>Détecté: {risk.détecté}</span>
                </div>
                <div className="mr-4 flex items-center mb-1">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>Statut: {risk.statut}</span>
                </div>
              </div>
            </div>
            
            {expandedId === risk.id && (
              <motion.div 
                className="p-4 bg-gray-50 border-t border-gray-100"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.2 }}
              >
                <div className="mb-3">
                  <p className="text-sm text-gray-600 mb-2">
                    <span className="font-medium">Responsable:</span> {risk.responsable}
                  </p>
                  <p className="text-sm text-gray-600">
                    <span className="font-medium">Description:</span> Une description détaillée du risque identifié et des impacts potentiels sur l'organisation.
                  </p>
                </div>
                
                <div className="mt-3 flex space-x-3">
                  <motion.button 
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-3 py-1 text-xs font-medium text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-lg transition duration-150 ease-in-out"
                  >
                    Mettre à jour
                  </motion.button>
                  <motion.button 
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-3 py-1 text-xs font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition duration-150 ease-in-out"
                  >
                    Assigner
                  </motion.button>
                  <motion.button 
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-3 py-1 text-xs font-medium text-green-700 bg-green-50 hover:bg-green-100 rounded-lg transition duration-150 ease-in-out"
                  >
                    Marquer comme résolu
                  </motion.button>
                </div>
              </motion.div>
            )}
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default RecentRisks;
