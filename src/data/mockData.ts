export const riskData = [
  { month: 'Jan', risques: 65, conformité: 78 },
  { month: 'Fév', risques: 59, conformité: 80 },
  { month: 'Mar', risques: 80, conformité: 81 },
  { month: 'Avr', risques: 81, conformité: 85 },
  { month: 'Mai', risques: 56, conformité: 88 },
  { month: 'Juin', risques: 55, conformité: 90 },
  { month: 'Juil', risques: 40, conformité: 91 },
  { month: 'Août', risques: 30, conformité: 95 },
  { month: 'Sept', risques: 45, conformité: 93 },
  { month: 'Oct', risques: 50, conformité: 91 },
  { month: 'Nov', risques: 42, conformité: 96 },
  { month: 'Déc', risques: 37, conformité: 98 },
];

export const risksDistribution = [
  { name: 'Critique', value: 15, color: '#FF5252' },
  { name: 'Élevé', value: 25, color: '#FFA726' },
  { name: 'Moyen', value: 35, color: '#FFEB3B' },
  { name: 'Faible', value: 25, color: '#66BB6A' },
];

export const complianceStatuses = [
  { name: 'Conforme', value: 68 },
  { name: 'En progression', value: 22 },
  { name: 'Non-conforme', value: 10 },
];

export const auditsByDepartment = [
  { name: 'Finances', completed: 18, pending: 4 },
  { name: 'IT', completed: 25, pending: 7 },
  { name: 'RH', completed: 12, pending: 3 },
  { name: 'Juridique', completed: 9, pending: 2 },
  { name: 'Opérations', completed: 15, pending: 6 },
];

export const recentAudits = [
  {
    id: 1,
    title: 'Audit de sécurité informatique',
    date: '28/08/2025',
    status: 'Terminé',
    department: 'IT',
    recommandations: 12
  },
  {
    id: 2,
    title: 'Audit de conformité RGPD',
    date: '15/08/2025',
    status: 'En cours',
    department: 'Juridique',
    recommandations: 8
  },
  {
    id: 3,
    title: 'Audit des processus financiers',
    date: '07/08/2025',
    status: 'Terminé',
    department: 'Finances',
    recommandations: 5
  },
  {
    id: 4,
    title: 'Audit des pratiques RH',
    date: '01/08/2025',
    status: 'Planifié',
    department: 'RH',
    recommandations: 0
  },
  {
    id: 5,
    title: 'Audit de la chaîne logistique',
    date: '20/07/2025',
    status: 'Terminé',
    department: 'Opérations',
    recommandations: 9
  },
];

export const recentRisks = [
  {
    id: 1,
    title: 'Faille de sécurité potentielle',
    niveau: 'Critique',
    détecté: '29/08/2025',
    statut: 'En analyse',
    responsable: 'Équipe Cybersécurité'
  },
  {
    id: 2,
    title: 'Non-conformité procédure ISO 27001',
    niveau: 'Élevé',
    détecté: '27/08/2025',
    statut: 'En traitement',
    responsable: 'Équipe Qualité'
  },
  {
    id: 3,
    title: 'Vulnérabilité API externe',
    niveau: 'Moyen',
    détecté: '25/08/2025',
    statut: 'Résolu',
    responsable: 'Équipe Développement'
  },
  {
    id: 4,
    title: 'Documentation RGPD incomplète',
    niveau: 'Élevé',
    détecté: '23/08/2025',
    statut: 'En traitement',
    responsable: 'Équipe Juridique'
  },
  {
    id: 5,
    title: 'Accès non-autorisé détecté',
    niveau: 'Critique',
    détecté: '20/08/2025',
    statut: 'Résolu',
    responsable: 'Équipe Cybersécurité'
  },
];

export const notifications = [
  {
    id: 1,
    title: 'Nouveau risque identifié',
    description: 'Une nouvelle vulnérabilité a été détectée dans le système de paiement',
    time: 'Il y a 5 minutes',
    read: false,
    priority: 'high'
  },
  {
    id: 2,
    title: 'Audit programmé',
    description: 'Un audit de conformité RGPD est programmé pour la semaine prochaine',
    time: 'Il y a 2 heures',
    read: false,
    priority: 'medium'
  },
  {
    id: 3,
    title: 'Mise à jour de la réglementation',
    description: 'Nouvelle directive européenne sur la protection des données',
    time: 'Il y a 1 jour',
    read: true,
    priority: 'medium'
  },
  {
    id: 4,
    title: 'Risque résolu',
    description: 'La vulnérabilité dans le système de facturation a été corrigée',
    time: 'Il y a 2 jours',
    read: true,
    priority: 'low'
  },
];

export const userInfo = {
  name: 'Thomas Durand',
  role: 'Responsable GRC',
  company: 'TechSecure Solutions',
  avatar: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=150'
};

export const companies = [
  { id: 1, name: 'TechSecure Solutions', risksCount: 45, complianceScore: 87 },
  { id: 2, name: 'DataGuard Systèmes', risksCount: 32, complianceScore: 92 },
  { id: 3, name: 'Nexus Innovations', risksCount: 58, complianceScore: 76 },
  { id: 4, name: 'SécuriTech', risksCount: 27, complianceScore: 89 },
];
