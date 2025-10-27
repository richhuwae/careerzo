import React, { createContext, useContext, useState, ReactNode } from 'react';

export type ApplicationStatus = 'applied' | 'in_progress' | 'interview' | 'offer' | 'rejected';

export interface Application {
  id: string;
  company: string;
  position: string;
  location: string;
  salary: string;
  appliedDate: string;
  status: ApplicationStatus;
  statusLabel: {
    en: string;
    fr: string;
  };
  description: string;
  nextAction?: {
    en: string;
    fr: string;
  };
}

interface ApplicationContextType {
  applications: Application[];
  setApplications: (applications: Application[]) => void;
  addApplication: (application: Application) => void;
  updateApplication: (id: string, updates: Partial<Application>) => void;
  deleteApplication: (id: string) => void;
}

const ApplicationContext = createContext<ApplicationContextType | undefined>(undefined);

// Initial mock data
const initialApplications: Application[] = [
  {
    id: '1',
    company: 'TechCorp Inc.',
    position: 'Senior Full Stack Developer',
    location: 'San Francisco, CA',
    salary: '$120k - $150k',
    appliedDate: '2025-10-20',
    status: 'interview',
    statusLabel: { en: 'Interview Scheduled', fr: 'Entretien planifié' },
    description: 'Leading tech company specializing in cloud solutions',
    nextAction: { en: 'Interview on Oct 25 at 10:00 AM', fr: 'Entretien le 25 oct à 10h00' }
  },
  {
    id: '2',
    company: 'StartupXYZ',
    position: 'Product Manager',
    location: 'New York, NY',
    salary: '$110k - $130k',
    appliedDate: '2025-10-22',
    status: 'applied',
    statusLabel: { en: 'Application Sent', fr: 'Candidature envoyée' },
    description: 'Fast-growing startup in fintech space'
  },
  {
    id: '3',
    company: 'InnovateLab',
    position: 'UX Designer',
    location: 'Remote',
    salary: '$90k - $110k',
    appliedDate: '2025-10-21',
    status: 'offer',
    statusLabel: { en: 'Offer Received', fr: 'Offre reçue' },
    description: 'Design-focused agency working with Fortune 500 clients',
    nextAction: { en: 'Respond by Oct 28', fr: 'Répondre avant le 28 oct' }
  },
  {
    id: '4',
    company: 'DataFlow Systems',
    position: 'Data Engineer',
    location: 'Austin, TX',
    salary: '$115k - $140k',
    appliedDate: '2025-10-19',
    status: 'in_progress',
    statusLabel: { en: 'Under Review', fr: 'En cours d\'examen' },
    description: 'Big data analytics and machine learning solutions',
    nextAction: { en: 'Waiting for HR response', fr: 'En attente de réponse RH' }
  },
  {
    id: '5',
    company: 'CloudServe',
    position: 'DevOps Engineer',
    location: 'Seattle, WA',
    salary: '$125k - $155k',
    appliedDate: '2025-10-18',
    status: 'in_progress',
    statusLabel: { en: 'Technical Review', fr: 'Examen technique' },
    description: 'Cloud infrastructure and automation experts'
  },
  {
    id: '6',
    company: 'FinanceHub',
    position: 'Frontend Developer',
    location: 'Boston, MA',
    salary: '$100k - $120k',
    appliedDate: '2025-10-15',
    status: 'applied',
    statusLabel: { en: 'Application Sent', fr: 'Candidature envoyée' },
    description: 'Financial services platform'
  }
];

export function ApplicationProvider({ children }: { children: ReactNode }) {
  const [applications, setApplications] = useState<Application[]>(initialApplications);

  const addApplication = (application: Application) => {
    setApplications(prev => [...prev, application]);
  };

  const updateApplication = (id: string, updates: Partial<Application>) => {
    setApplications(prev =>
      prev.map(app => (app.id === id ? { ...app, ...updates } : app))
    );
  };

  const deleteApplication = (id: string) => {
    setApplications(prev => prev.filter(app => app.id !== id));
  };

  return (
    <ApplicationContext.Provider
      value={{
        applications,
        setApplications,
        addApplication,
        updateApplication,
        deleteApplication
      }}
    >
      {children}
    </ApplicationContext.Provider>
  );
}

export function useApplications() {
  const context = useContext(ApplicationContext);
  if (context === undefined) {
    throw new Error('useApplications must be used within an ApplicationProvider');
  }
  return context;
}
