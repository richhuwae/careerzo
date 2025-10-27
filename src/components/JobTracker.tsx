import React, { useState } from 'react';
import { Plus, Search, Filter, MoreVertical, Calendar, MapPin, DollarSign, X, Building2, Briefcase } from 'lucide-react';
import { Badge } from './ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';

interface JobTrackerProps {
  lang: 'en' | 'fr';
}

type JobStatus = 'Applied' | 'Interview' | 'Offer' | 'Rejected';

interface Job {
  id: string;
  company: string;
  position: string;
  location: string;
  salary: string;
  applied: string;
  status: JobStatus;
  stage: string;
  description?: string;
}

export default function JobTracker({ lang }: JobTrackerProps) {
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [jobs, setJobs] = useState<Job[]>([
    {
      id: '1',
      company: 'TechCorp Inc.',
      position: 'Senior Full Stack Developer',
      location: 'San Francisco, CA',
      salary: '$120k - $160k',
      applied: 'Jan 15, 2024',
      status: 'Interview',
      stage: 'Technical Round',
      description: 'Leading tech company specializing in cloud solutions'
    },
    {
      id: '2',
      company: 'StartupXYZ',
      position: 'Product Manager',
      location: 'Remote',
      salary: '$100k - $140k',
      applied: 'Jan 18, 2024',
      status: 'Applied',
      stage: 'Screening',
      description: 'Fast-growing startup in fintech'
    },
    {
      id: '3',
      company: 'InnovateLab',
      position: 'UX Designer',
      location: 'New York, NY',
      salary: '$90k - $120k',
      applied: 'Jan 10, 2024',
      status: 'Offer',
      stage: 'Offer Received',
      description: 'Design-focused agency'
    },
    {
      id: '4',
      company: 'DataCorp',
      position: 'Data Scientist',
      location: 'Boston, MA',
      salary: '$110k - $150k',
      applied: 'Jan 5, 2024',
      status: 'Rejected',
      stage: 'Not Selected',
      description: 'Big data analytics company'
    },
    {
      id: '5',
      company: 'CloudServe',
      position: 'DevOps Engineer',
      location: 'Seattle, WA',
      salary: '$125k - $155k',
      applied: 'Jan 20, 2024',
      status: 'Interview',
      stage: 'First Round',
      description: 'Cloud infrastructure experts'
    },
    {
      id: '6',
      company: 'FinanceHub',
      position: 'Frontend Developer',
      location: 'Boston, MA',
      salary: '$100k - $120k',
      applied: 'Jan 22, 2024',
      status: 'Applied',
      stage: 'Application Sent',
      description: 'Financial services platform'
    },
    {
      id: '7',
      company: 'AI Dynamics',
      position: 'Machine Learning Engineer',
      location: 'San Francisco, CA',
      salary: '$140k - $170k',
      applied: 'Jan 12, 2024',
      status: 'Interview',
      stage: 'Second Round',
      description: 'AI research and development'
    },
    {
      id: '8',
      company: 'EcoTech Solutions',
      position: 'Backend Developer',
      location: 'Portland, OR',
      salary: '$105k - $130k',
      applied: 'Jan 8, 2024',
      status: 'Applied',
      stage: 'Under Review',
      description: 'Sustainable technology'
    },
    {
      id: '9',
      company: 'HealthTech Pro',
      position: 'Full Stack Developer',
      location: 'Chicago, IL',
      salary: '$110k - $135k',
      applied: 'Jan 3, 2024',
      status: 'Rejected',
      stage: 'Position Filled',
      description: 'Healthcare technology'
    },
    {
      id: '10',
      company: 'GameDev Studios',
      position: 'Graphics Engineer',
      location: 'Remote',
      salary: '$120k - $145k',
      applied: 'Jan 16, 2024',
      status: 'Applied',
      stage: 'Application Sent',
      description: 'AAA game development'
    }
  ]);

  // Form state for new application
  const [newApplication, setNewApplication] = useState({
    company: '',
    position: '',
    location: '',
    salary: '',
    status: 'Applied' as JobStatus,
    description: ''
  });

  const content = {
    en: {
      title: 'Job Tracker',
      subtitle: 'Manage your job applications',
      addNew: 'Add Application',
      search: 'Search applications...',
      filters: ['All', 'Applied', 'Interview', 'Offer', 'Rejected'],
      filterCounts: {
        all: jobs.length,
        applied: jobs.filter(j => j.status === 'Applied').length,
        interview: jobs.filter(j => j.status === 'Interview').length,
        offer: jobs.filter(j => j.status === 'Offer').length,
        rejected: jobs.filter(j => j.status === 'Rejected').length
      },
      noResults: 'No applications found',
      addDialog: {
        title: 'Add New Application',
        description: 'Fill in the details of your job application',
        company: 'Company Name',
        companyPlaceholder: 'e.g., TechCorp Inc.',
        position: 'Position',
        positionPlaceholder: 'e.g., Senior Developer',
        location: 'Location',
        locationPlaceholder: 'e.g., San Francisco, CA',
        salary: 'Salary Range',
        salaryPlaceholder: 'e.g., $100k - $120k',
        status: 'Status',
        description: 'Description (Optional)',
        descriptionPlaceholder: 'Brief description of the company or role...',
        cancel: 'Cancel',
        submit: 'Add Application'
      },
      statusOptions: {
        Applied: 'Applied',
        Interview: 'Interview',
        Offer: 'Offer',
        Rejected: 'Rejected'
      }
    },
    fr: {
      title: 'Suivi des emplois',
      subtitle: 'Gérez vos candidatures',
      addNew: 'Ajouter une candidature',
      search: 'Rechercher des candidatures...',
      filters: ['Toutes', 'Candidature envoyée', 'Entretien', 'Offre', 'Rejetée'],
      filterCounts: {
        all: jobs.length,
        applied: jobs.filter(j => j.status === 'Applied').length,
        interview: jobs.filter(j => j.status === 'Interview').length,
        offer: jobs.filter(j => j.status === 'Offer').length,
        rejected: jobs.filter(j => j.status === 'Rejected').length
      },
      noResults: 'Aucune candidature trouvée',
      addDialog: {
        title: 'Ajouter une nouvelle candidature',
        description: 'Remplissez les détails de votre candidature',
        company: 'Nom de l\'entreprise',
        companyPlaceholder: 'ex., TechCorp Inc.',
        position: 'Poste',
        positionPlaceholder: 'ex., Développeur Senior',
        location: 'Lieu',
        locationPlaceholder: 'ex., San Francisco, CA',
        salary: 'Fourchette salariale',
        salaryPlaceholder: 'ex., 100k$ - 120k$',
        status: 'Statut',
        description: 'Description (Optionnel)',
        descriptionPlaceholder: 'Brève description de l\'entreprise ou du poste...',
        cancel: 'Annuler',
        submit: 'Ajouter la candidature'
      },
      statusOptions: {
        Applied: 'Candidature envoyée',
        Interview: 'Entretien',
        Offer: 'Offre',
        Rejected: 'Rejetée'
      }
    }
  };

  const t = content[lang];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Interview':
        return 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300';
      case 'Applied':
        return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300';
      case 'Offer':
        return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300';
      case 'Rejected':
        return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300';
      default:
        return 'bg-gray-100 text-gray-700 dark:bg-gray-900/30 dark:text-gray-300';
    }
  };

  // Filter jobs based on active filter and search term
  const getFilteredJobs = () => {
    let filtered = jobs;

    // Filter by status
    if (activeFilter !== 'all') {
      const statusMap: { [key: string]: JobStatus } = {
        'applied': 'Applied',
        'candidature envoyée': 'Applied',
        'interview': 'Interview',
        'entretien': 'Interview',
        'offer': 'Offer',
        'offre': 'Offer',
        'rejected': 'Rejected',
        'rejetée': 'Rejected'
      };
      const status = statusMap[activeFilter.toLowerCase()];
      if (status) {
        filtered = filtered.filter(job => job.status === status);
      }
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(job =>
        job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.position.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.location.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    return filtered;
  };

  const filteredJobs = getFilteredJobs();

  // Handle form submission
  const handleAddApplication = (e: React.FormEvent) => {
    e.preventDefault();
    
    const currentDate = new Date().toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });

    const stageMap: { [key in JobStatus]: string } = {
      'Applied': 'Application Sent',
      'Interview': 'Interview Scheduled',
      'Offer': 'Offer Received',
      'Rejected': 'Not Selected'
    };

    const newJob: Job = {
      id: Date.now().toString(),
      company: newApplication.company,
      position: newApplication.position,
      location: newApplication.location,
      salary: newApplication.salary,
      applied: currentDate,
      status: newApplication.status,
      stage: stageMap[newApplication.status],
      description: newApplication.description
    };

    setJobs([newJob, ...jobs]);
    
    // Reset form
    setNewApplication({
      company: '',
      position: '',
      location: '',
      salary: '',
      status: 'Applied',
      description: ''
    });
    
    setIsAddDialogOpen(false);
  };

  return (
    <div className="min-h-screen px-6 py-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="mb-2 text-gray-900 dark:text-white" style={{ fontFamily: lang === 'en' ? 'Inter' : 'Poppins' }}>
              {t.title}
            </h1>
            <p className="text-gray-600 dark:text-gray-400" style={{ fontFamily: lang === 'en' ? 'Inter' : 'Poppins' }}>
              {t.subtitle}
            </p>
          </div>
          <button
            onClick={() => setIsAddDialogOpen(true)}
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:from-purple-700 hover:to-pink-700 transition-all flex items-center gap-2 shadow-lg hover:shadow-xl"
            style={{ fontFamily: lang === 'en' ? 'Inter' : 'Poppins' }}
          >
            <Plus className="w-5 h-5" />
            {t.addNew}
          </button>
        </div>

        {/* Search and Filters */}
        <div className="mb-6 flex gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 dark:text-gray-400" />
            <input
              type="text"
              placeholder={t.search}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-xl backdrop-blur-xl bg-white/40 dark:bg-white/5 border border-white/40 dark:border-white/10 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
              style={{ fontFamily: lang === 'en' ? 'Inter' : 'Poppins' }}
            />
          </div>
          <button className="px-6 py-3 rounded-xl backdrop-blur-xl bg-white/40 dark:bg-white/5 border border-white/40 dark:border-white/10 text-gray-900 dark:text-white hover:bg-white/50 dark:hover:bg-white/10 transition-all flex items-center gap-2">
            <Filter className="w-5 h-5" />
          </button>
        </div>

        {/* Status Filters */}
        <div className="mb-8 flex flex-wrap gap-2">
          {t.filters.map((filter, index) => {
            const filterKey = filter.toLowerCase().replace(' ', '');
            const countKey = ['all', 'applied', 'candidature envoyée', 'interview', 'entretien', 'offer', 'offre', 'rejected', 'rejetée'].includes(filter.toLowerCase()) 
              ? filter.toLowerCase() === 'toutes' ? 'all' 
              : filter.toLowerCase() === 'candidature envoyée' ? 'applied'
              : filter.toLowerCase() === 'entretien' ? 'interview'
              : filter.toLowerCase() === 'offre' ? 'offer'
              : filter.toLowerCase() === 'rejetée' ? 'rejected'
              : filter.toLowerCase()
              : 'all';
            const count = t.filterCounts[countKey as keyof typeof t.filterCounts] || 0;

            return (
              <button
                key={index}
                onClick={() => setActiveFilter(filter.toLowerCase())}
                className={`px-4 py-2 rounded-lg transition-all flex items-center gap-2 ${
                  activeFilter === filter.toLowerCase()
                    ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg'
                    : 'backdrop-blur-xl bg-white/30 dark:bg-white/5 border border-white/40 dark:border-white/10 text-gray-700 dark:text-gray-300 hover:bg-white/40 dark:hover:bg-white/10'
                }`}
                style={{ fontFamily: lang === 'en' ? 'Inter' : 'Poppins' }}
              >
                {filter}
                <span className={`px-2 py-0.5 rounded-full text-xs ${
                  activeFilter === filter.toLowerCase()
                    ? 'bg-white/20'
                    : 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300'
                }`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Jobs List */}
        {filteredJobs.length === 0 ? (
          <div className="p-12 rounded-2xl backdrop-blur-xl bg-white/40 dark:bg-white/5 border border-white/40 dark:border-white/10 text-center">
            <p className="text-gray-600 dark:text-gray-400" style={{ fontFamily: lang === 'en' ? 'Inter' : 'Poppins' }}>
              {t.noResults}
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredJobs.map((job) => (
              <div
                key={job.id}
                className="p-6 rounded-2xl backdrop-blur-xl bg-white/40 dark:bg-white/5 border border-white/40 dark:border-white/10 hover:bg-white/50 dark:hover:bg-white/10 transition-all hover:scale-[1.01]"
                style={{ fontFamily: lang === 'en' ? 'Inter' : 'Poppins' }}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-xl text-gray-900 dark:text-white">{job.company}</h3>
                      <Badge className={getStatusColor(job.status)}>{job.stage}</Badge>
                    </div>
                    <p className="text-lg text-gray-800 dark:text-gray-200 mb-4">{job.position}</p>
                    {job.description && (
                      <p className="text-gray-600 dark:text-gray-400 mb-3">{job.description}</p>
                    )}
                    <div className="flex flex-wrap gap-4 text-gray-600 dark:text-gray-400">
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4" />
                        {job.location}
                      </div>
                      <div className="flex items-center gap-2">
                        <DollarSign className="w-4 h-4" />
                        {job.salary}
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        {job.applied}
                      </div>
                    </div>
                  </div>
                  <button className="p-2 rounded-lg hover:bg-white/30 dark:hover:bg-white/10 transition-all">
                    <MoreVertical className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Add Application Dialog */}
      <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
        <DialogContent className="backdrop-blur-xl bg-white/95 dark:bg-slate-900/95 border border-white/40 dark:border-white/10 max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-2xl text-gray-900 dark:text-white" style={{ fontFamily: lang === 'en' ? 'Inter' : 'Poppins' }}>
              {t.addDialog.title}
            </DialogTitle>
            <DialogDescription className="text-gray-600 dark:text-gray-400" style={{ fontFamily: lang === 'en' ? 'Inter' : 'Poppins' }}>
              {t.addDialog.description}
            </DialogDescription>
          </DialogHeader>
          
          <form onSubmit={handleAddApplication} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="company" className="text-gray-900 dark:text-white" style={{ fontFamily: lang === 'en' ? 'Inter' : 'Poppins' }}>
                  {t.addDialog.company} *
                </Label>
                <div className="relative">
                  <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 dark:text-gray-400" />
                  <Input
                    id="company"
                    required
                    placeholder={t.addDialog.companyPlaceholder}
                    value={newApplication.company}
                    onChange={(e) => setNewApplication({ ...newApplication, company: e.target.value })}
                    className="pl-10 bg-white/50 dark:bg-white/5 border-white/40 dark:border-white/10 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
                    style={{ fontFamily: lang === 'en' ? 'Inter' : 'Poppins' }}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="position" className="text-gray-900 dark:text-white" style={{ fontFamily: lang === 'en' ? 'Inter' : 'Poppins' }}>
                  {t.addDialog.position} *
                </Label>
                <div className="relative">
                  <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 dark:text-gray-400" />
                  <Input
                    id="position"
                    required
                    placeholder={t.addDialog.positionPlaceholder}
                    value={newApplication.position}
                    onChange={(e) => setNewApplication({ ...newApplication, position: e.target.value })}
                    className="pl-10 bg-white/50 dark:bg-white/5 border-white/40 dark:border-white/10 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
                    style={{ fontFamily: lang === 'en' ? 'Inter' : 'Poppins' }}
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="location" className="text-gray-900 dark:text-white" style={{ fontFamily: lang === 'en' ? 'Inter' : 'Poppins' }}>
                  {t.addDialog.location} *
                </Label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 dark:text-gray-400" />
                  <Input
                    id="location"
                    required
                    placeholder={t.addDialog.locationPlaceholder}
                    value={newApplication.location}
                    onChange={(e) => setNewApplication({ ...newApplication, location: e.target.value })}
                    className="pl-10 bg-white/50 dark:bg-white/5 border-white/40 dark:border-white/10 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
                    style={{ fontFamily: lang === 'en' ? 'Inter' : 'Poppins' }}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="salary" className="text-gray-900 dark:text-white" style={{ fontFamily: lang === 'en' ? 'Inter' : 'Poppins' }}>
                  {t.addDialog.salary} *
                </Label>
                <div className="relative">
                  <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 dark:text-gray-400" />
                  <Input
                    id="salary"
                    required
                    placeholder={t.addDialog.salaryPlaceholder}
                    value={newApplication.salary}
                    onChange={(e) => setNewApplication({ ...newApplication, salary: e.target.value })}
                    className="pl-10 bg-white/50 dark:bg-white/5 border-white/40 dark:border-white/10 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
                    style={{ fontFamily: lang === 'en' ? 'Inter' : 'Poppins' }}
                  />
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="status" className="text-gray-900 dark:text-white" style={{ fontFamily: lang === 'en' ? 'Inter' : 'Poppins' }}>
                {t.addDialog.status} *
              </Label>
              <Select
                value={newApplication.status}
                onValueChange={(value) => setNewApplication({ ...newApplication, status: value as JobStatus })}
              >
                <SelectTrigger className="bg-white/50 dark:bg-white/5 border-white/40 dark:border-white/10 text-gray-900 dark:text-white" style={{ fontFamily: lang === 'en' ? 'Inter' : 'Poppins' }}>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-white/95 dark:bg-slate-900/95 border-white/40 dark:border-white/10">
                  {Object.entries(t.statusOptions).map(([key, value]) => (
                    <SelectItem key={key} value={key} className="text-gray-900 dark:text-white" style={{ fontFamily: lang === 'en' ? 'Inter' : 'Poppins' }}>
                      {value}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description" className="text-gray-900 dark:text-white" style={{ fontFamily: lang === 'en' ? 'Inter' : 'Poppins' }}>
                {t.addDialog.description}
              </Label>
              <Textarea
                id="description"
                placeholder={t.addDialog.descriptionPlaceholder}
                value={newApplication.description}
                onChange={(e) => setNewApplication({ ...newApplication, description: e.target.value })}
                rows={3}
                className="bg-white/50 dark:bg-white/5 border-white/40 dark:border-white/10 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
                style={{ fontFamily: lang === 'en' ? 'Inter' : 'Poppins' }}
              />
            </div>

            <div className="flex gap-3 justify-end pt-4">
              <button
                type="button"
                onClick={() => setIsAddDialogOpen(false)}
                className="px-6 py-2 rounded-lg backdrop-blur-xl bg-white/40 dark:bg-white/5 border border-white/40 dark:border-white/10 text-gray-900 dark:text-white hover:bg-white/50 dark:hover:bg-white/10 transition-all"
                style={{ fontFamily: lang === 'en' ? 'Inter' : 'Poppins' }}
              >
                {t.addDialog.cancel}
              </button>
              <button
                type="submit"
                className="px-6 py-2 rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:from-purple-700 hover:to-pink-700 transition-all shadow-lg"
                style={{ fontFamily: lang === 'en' ? 'Inter' : 'Poppins' }}
              >
                {t.addDialog.submit}
              </button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
