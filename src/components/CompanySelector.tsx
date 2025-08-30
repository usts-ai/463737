import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { companies } from '../data/mockData';

interface CompanySelectorProps {
  delay?: number;
}

const CompanySelector: React.FC<CompanySelectorProps> = ({ delay = 0 }) => {
  const [selectedCompany, setSelectedCompany] = useState(companies[0]);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <motion.div 
      className="bg-white rounded-xl shadow-md p-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
    >
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-bold text-gray-800">Entreprise</h3>
        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="px-3 py-1 text-xs font-medium text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-lg transition duration-150 ease-in-out"
          onClick={() => setDropdownOpen(!dropdownOpen)}
        >
          Changer
        </motion.button>
      </div>

      <div className="relative">
        <div 
          className="p-3 border border-gray-200 rounded-lg flex justify-between items-center cursor-pointer"
          onClick={() => setDropdownOpen(!dropdownOpen)}
        >
          <div className="flex items-center">
            <div className="w-10 h-10 bg-blue-600 rounded-md flex items-center justify-center text-white font-bold">
              {selectedCompany.name.charAt(0)}
            </div>
            <div className="ml-3">
              <h4 className="font-medium text-gray-800">{selectedCompany.name}</h4>
              <div className="flex items-center mt-1">
                <span className="text-xs text-gray-500 flex items-center mr-3">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                  {selectedCompany.risksCount} risques
                </span>
                <span className="text-xs text-gray-500 flex items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                  Score: {selectedCompany.complianceScore}%
                </span>
              </div>
            </div>
          </div>
          <div>
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              className={`h-5 w-5 text-gray-500 transition-transform ${dropdownOpen ? 'transform rotate-180' : ''}`}
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>

        {dropdownOpen && (
          <motion.div 
            className="absolute left-0 right-0 mt-2 bg-white border border-gray-200 rounded-lg shadow-lg z-10 overflow-hidden"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
          >
            {companies.map((company) => (
              <motion.div 
                key={company.id}
                className={`p-3 hover:bg-gray-50 cursor-pointer transition-colors duration-150 ${selectedCompany.id === company.id ? 'bg-blue-50' : ''}`}
                whileHover={{ backgroundColor: '#F3F4F6' }}
                onClick={() => {
                  setSelectedCompany(company);
                  setDropdownOpen(false);
                }}
              >
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-blue-600 rounded-md flex items-center justify-center text-white font-bold">
                    {company.name.charAt(0)}
                  </div>
                  <div className="ml-3">
                    <h4 className="font-medium text-gray-800">{company.name}</h4>
                    <div className="flex items-center mt-1">
                      <span className="text-xs text-gray-500 flex items-center mr-3">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                        </svg>
                        {company.risksCount} risques
                      </span>
                      <span className="text-xs text-gray-500 flex items-center">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                        </svg>
                        Score: {company.complianceScore}%
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
            <div className="p-3 border-t border-gray-200">
              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition duration-150 ease-in-out"
              >
                Ajouter une nouvelle entreprise
              </motion.button>
            </div>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};

export default CompanySelector;
