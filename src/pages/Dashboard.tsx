import React from 'react';
import { motion } from 'framer-motion';

// Importation des composants
import StatCard from '../components/StatCard';
import RiskComplianceChart from '../components/RiskComplianceChart';
import RiskDistributionChart from '../components/RiskDistributionChart';
import ComplianceStatus from '../components/ComplianceStatus';
import RecentAudits from '../components/RecentAudits';
import RecentRisks from '../components/RecentRisks';
import CompanySelector from '../components/CompanySelector';

const Dashboard: React.FC = () => {
  return (
    <div className="bg-gray-50 min-h-screen pb-10">
      <div className="pt-6 px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <motion.h1
            className="text-2xl font-bold text-gray-900"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            Tableau de bord GRC
          </motion.h1>
          <motion.p 
            className="mt-1 text-sm text-gray-600"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Vue d'ensemble de la gouvernance, des risques et de la conformité
          </motion.p>
        </div>

        <CompanySelector delay={0.2} />

        {/* Cartes de statistiques */}
        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard 
            title="Risques totaux" 
            value="124" 
            icon="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" 
            iconBg="bg-red-500" 
            change="+12% depuis le dernier mois" 
            changeType="negative"
            delay={0.3}
          />
          <StatCard 
            title="Score de conformité" 
            value="68%" 
            icon="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" 
            iconBg="bg-green-500" 
            change="+5% depuis le dernier mois" 
            changeType="positive"
            delay={0.4}
          />
          <StatCard 
            title="Audits réalisés" 
            value="37" 
            icon="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" 
            iconBg="bg-blue-500" 
            change="8 en cours" 
            changeType="neutral"
            delay={0.5}
          />
          <StatCard 
            title="Recommandations" 
            value="85" 
            icon="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" 
            iconBg="bg-purple-500" 
            change="42 complétées" 
            changeType="positive"
            delay={0.6}
          />
        </div>

        {/* Graphiques principaux */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <RiskComplianceChart delay={0.7} />
          </div>
          <div>
            <RiskDistributionChart delay={0.8} />
          </div>
        </div>

        {/* Statut de conformité et activités récentes */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div>
            <ComplianceStatus delay={0.9} />
          </div>
          <div className="lg:col-span-2">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <RecentAudits delay={1} />
              <RecentRisks delay={1.1} />
            </div>
          </div>
        </div>

        {/* Section Actions rapides */}
        <motion.div
          className="mt-8 bg-white rounded-xl shadow-md p-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1.2 }}
        >
          <h3 className="text-lg font-bold text-gray-800 mb-4">Actions rapides</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {[
              { icon: 'M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z', label: 'Nouveau risque' },
              { icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2', label: 'Planifier audit' },
              { icon: 'M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z', label: 'Rapport' },
              { icon: 'M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9', label: 'Alertes' },
              { icon: 'M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z', label: 'Calendrier' },
              { icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z', label: 'Utilisateurs' },
            ].map((action, index) => (
              <motion.div
                key={action.label}
                className="bg-gray-50 rounded-lg p-4 flex flex-col items-center text-center cursor-pointer hover:bg-blue-50 transition-colors duration-200"
                whileHover={{ scale: 1.05, backgroundColor: '#EFF6FF' }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 1.2 + index * 0.1 }}
              >
                <div className="bg-blue-100 text-blue-600 p-2 rounded-full mb-2">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={action.icon} />
                  </svg>
                </div>
                <span className="text-xs font-medium text-gray-700">{action.label}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;
