import React, { useState } from 'react';
import { Briefcase, FileText, Send, CheckCircle, Clock, TrendingUp, ArrowLeft, ArrowRight, MapPin, Calendar, DollarSign, ExternalLink, Search } from 'lucide-react';
import { Card } from './ui/card';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import { useApplications, type Application } from '../utils/ApplicationContext';

interface DashboardProps {
  lang: 'en' | 'fr';
}

type CategoryType = 'total' | 'in_progress' | 'interviews' | 'offers';

export default function Dashboard({ lang }: DashboardProps) {
  const { applications } = useApplications();
  const [selectedCategory, setSelectedCategory] = useState<CategoryType | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  // Calculate stats from real application data
  const stats = {
    total: applications.length,
    in_progress: applications.filter(app => app.status === 'in_progress').length,
    interviews: applications.filter(app => app.status === 'interview').length,
    offers: applications.filter(app => app.status === 'offer').length
  };

  // Filter applications based on category and search term
  const getFilteredApplications = (category: CategoryType | null): Application[] => {
    let filtered = applications;
    
    // Filter by category
    if (category && category !== 'total') {
      switch (category) {
        case 'in_progress':
          filtered = filtered.filter(app => app.status === 'in_progress');
          break;
        case 'interviews':
          filtered = filtered.filter(app => app.status === 'interview');
          break;
        case 'offers':
          filtered = filtered.filter(app => app.status === 'offer');
          break;
      }
    }
    
    // Filter by search term
    if (searchTerm) {
      const searchLower = searchTerm.toLowerCase();
      filtered = filtered.filter(app =>
        app.company.toLowerCase().includes(searchLower) ||
        app.position.toLowerCase().includes(searchLower) ||
        app.location.toLowerCase().includes(searchLower) ||
        app.description.toLowerCase().includes(searchLower)
      );
    }
    
    return filtered;
  };

  const content = {
    en: {
      title: 'Dashboard',
      welcome: 'Welcome back, Alex!',
      stats: [
        { label: 'Total Applications', value: stats.total.toString(), icon: Briefcase, color: 'from-blue-500 to-cyan-500', category: 'total' as CategoryType },
        { label: 'In Progress', value: stats.in_progress.toString(), icon: Clock, color: 'from-yellow-500 to-orange-500', category: 'in_progress' as CategoryType },
        { label: 'Interviews', value: stats.interviews.toString(), icon: Send, color: 'from-purple-500 to-pink-500', category: 'interviews' as CategoryType },
        { label: 'Offers', value: stats.offers.toString(), icon: CheckCircle, color: 'from-green-500 to-emerald-500', category: 'offers' as CategoryType }
      ],
      recentActivity: 'Recent Activity',
      activities: [
        { type: 'interview', company: 'TechCorp', position: 'Senior Developer', status: 'Scheduled', time: '2 hours ago' },
        { type: 'applied', company: 'StartupXYZ', position: 'Product Manager', status: 'Applied', time: '1 day ago' },
        { type: 'offer', company: 'InnovateLab', position: 'UX Designer', status: 'Offer Received', time: '2 days ago' }
      ],
      quickStats: 'Quick Stats',
      responseRate: 'Response Rate',
      applicationProgress: 'Application Progress This Month',
      viewApplications: 'View Applications',
      backToDashboard: 'Back to Dashboard',
      appliedOn: 'Applied on',
      noApplications: 'No applications in this category yet.',
      clickToView: 'Click to view details',
      search: 'Search applications...'
    },
    fr: {
      title: 'Tableau de bord',
      welcome: 'Bon retour, Alex!',
      stats: [
        { label: 'Candidatures totales', value: stats.total.toString(), icon: Briefcase, color: 'from-blue-500 to-cyan-500', category: 'total' as CategoryType },
        { label: 'En cours', value: stats.in_progress.toString(), icon: Clock, color: 'from-yellow-500 to-orange-500', category: 'in_progress' as CategoryType },
        { label: 'Entretiens', value: stats.interviews.toString(), icon: Send, color: 'from-purple-500 to-pink-500', category: 'interviews' as CategoryType },
        { label: 'Offres', value: stats.offers.toString(), icon: CheckCircle, color: 'from-green-500 to-emerald-500', category: 'offers' as CategoryType }
      ],
      recentActivity: 'Activité récente',
      activities: [
        { type: 'interview', company: 'TechCorp', position: 'Développeur Senior', status: 'Planifié', time: 'il y a 2 heures' },
        { type: 'applied', company: 'StartupXYZ', position: 'Chef de produit', status: 'Candidature envoyée', time: 'il y a 1 jour' },
        { type: 'offer', company: 'InnovateLab', position: 'Designer UX', status: 'Offre reçue', time: 'il y a 2 jours' }
      ],
      quickStats: 'Statistiques rapides',
      responseRate: 'Taux de réponse',
      applicationProgress: 'Progrès des candidatures ce mois',
      viewApplications: 'Voir les candidatures',
      backToDashboard: 'Retour au tableau de bord',
      appliedOn: 'Candidature envoyée le',
      noApplications: 'Aucune candidature dans cette catégorie pour le moment.',
      clickToView: 'Cliquer pour voir les détails',
      search: 'Rechercher des candidatures...'
    }
  };

  const t = content[lang];

  // Get category title
  const getCategoryTitle = (category: CategoryType | null): string => {
    if (!category) return t.title;
    const stat = t.stats.find(s => s.category === category);
    return stat ? stat.label : t.title;
  };

  const filteredApplications = getFilteredApplications(selectedCategory);

  // Format date
  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    return date.toLocaleDateString(lang === 'en' ? 'en-US' : 'fr-FR', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  // Get status badge color
  const getStatusColor = (status: ApplicationStatus): string => {
    switch (status) {
      case 'applied':
        return 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300';
      case 'in_progress':
        return 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300';
      case 'interview':
        return 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300';
      case 'offer':
        return 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300';
      case 'rejected':
        return 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300';
      default:
        return 'bg-gray-100 dark:bg-gray-900/30 text-gray-700 dark:text-gray-300';
    }
  };

  // If a category is selected, show the filtered view
  if (selectedCategory !== null) {
    return (
      <div className="min-h-screen px-6 py-8">
        <div className="max-w-7xl mx-auto">
          {/* Header with Back Button */}
          <div className="mb-8">
            <button
              onClick={() => {
                setSelectedCategory(null);
                setSearchTerm('');
              }}
              className="flex items-center gap-2 mb-4 text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300 transition-colors"
              style={{ fontFamily: lang === 'en' ? 'Inter' : 'Poppins' }}
            >
              <ArrowLeft className="w-5 h-5" />
              {t.backToDashboard}
            </button>
            <h1 className="mb-2 text-gray-900 dark:text-white" style={{ fontFamily: lang === 'en' ? 'Inter' : 'Poppins' }}>
              {getCategoryTitle(selectedCategory)}
            </h1>
            <p className="text-gray-600 dark:text-gray-400" style={{ fontFamily: lang === 'en' ? 'Inter' : 'Poppins' }}>
              {filteredApplications.length} {lang === 'en' ? 'applications' : 'candidatures'}
            </p>
          </div>

          {/* Search Bar */}
          <div className="mb-6 relative">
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

          {/* Applications List */}
          {filteredApplications.length === 0 ? (
            <div className="p-12 rounded-2xl backdrop-blur-xl bg-white/40 dark:bg-white/5 border border-white/40 dark:border-white/10 text-center">
              <p className="text-gray-600 dark:text-gray-400" style={{ fontFamily: lang === 'en' ? 'Inter' : 'Poppins' }}>
                {t.noApplications}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4">
              {filteredApplications.map((app) => (
                <div
                  key={app.id}
                  className="p-6 rounded-2xl backdrop-blur-xl bg-white/40 dark:bg-white/5 border border-white/40 dark:border-white/10 hover:bg-white/50 dark:hover:bg-white/10 transition-all hover:scale-[1.01] cursor-pointer"
                  style={{ fontFamily: lang === 'en' ? 'Inter' : 'Poppins' }}
                >
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3 className="text-xl text-gray-900 dark:text-white mb-1">
                            {app.position}
                          </h3>
                          <div className="text-lg text-gray-700 dark:text-gray-300 mb-2">
                            {app.company}
                          </div>
                        </div>
                        <div className={`px-3 py-1 rounded-full ${getStatusColor(app.status)}`}>
                          {app.statusLabel[lang]}
                        </div>
                      </div>

                      <p className="text-gray-600 dark:text-gray-400 mb-4">
                        {app.description}
                      </p>

                      <div className="flex flex-wrap gap-4 mb-4">
                        <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                          <MapPin className="w-4 h-4" />
                          <span>{app.location}</span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                          <DollarSign className="w-4 h-4" />
                          <span>{app.salary}</span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                          <Calendar className="w-4 h-4" />
                          <span>{t.appliedOn} {formatDate(app.appliedDate)}</span>
                        </div>
                      </div>

                      {app.nextAction && (
                        <div className="p-3 rounded-xl bg-purple-100 dark:bg-purple-900/30 border border-purple-200 dark:border-purple-800/30">
                          <div className="flex items-center gap-2">
                            <Clock className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                            <span className="text-purple-700 dark:text-purple-300">
                              {app.nextAction[lang]}
                            </span>
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="flex md:flex-col gap-2">
                      <button className="px-4 py-2 rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:from-purple-700 hover:to-pink-700 transition-all flex items-center gap-2 whitespace-nowrap">
                        <span>{lang === 'en' ? 'View Details' : 'Voir détails'}</span>
                        <ExternalLink className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  // Default dashboard view
  return (
    <div className="min-h-screen px-6 py-8">
      <div className="max-w-7xl mx-auto">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="mb-2 text-gray-900 dark:text-white" style={{ fontFamily: lang === 'en' ? 'Inter' : 'Poppins' }}>
            {t.welcome}
          </h1>
          <p className="text-gray-600 dark:text-gray-400" style={{ fontFamily: lang === 'en' ? 'Inter' : 'Poppins' }}>
            {t.title}
          </p>
        </div>

        {/* Stats Grid - Now Clickable */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {t.stats.map((stat, index) => (
            <button
              key={index}
              onClick={() => setSelectedCategory(stat.category)}
              className="p-6 rounded-2xl backdrop-blur-xl bg-white/40 dark:bg-white/5 border border-white/40 dark:border-white/10 hover:scale-105 hover:bg-white/50 dark:hover:bg-white/10 transition-all text-left cursor-pointer group"
              style={{ fontFamily: lang === 'en' ? 'Inter' : 'Poppins' }}
            >
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
              <div className="text-3xl text-gray-900 dark:text-white mb-1">{stat.value}</div>
              <div className="text-gray-600 dark:text-gray-400 mb-2">{stat.label}</div>
              <div className="text-purple-600 dark:text-purple-400 text-sm flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                {t.clickToView}
                <ArrowRight className="w-4 h-4" />
              </div>
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Activity */}
          <div className="lg:col-span-2">
            <div className="p-6 rounded-2xl backdrop-blur-xl bg-white/40 dark:bg-white/5 border border-white/40 dark:border-white/10">
              <h2 className="mb-6 text-gray-900 dark:text-white" style={{ fontFamily: lang === 'en' ? 'Inter' : 'Poppins' }}>
                {t.recentActivity}
              </h2>
              <div className="space-y-4">
                {t.activities.map((activity, index) => (
                  <div
                    key={index}
                    className="p-4 rounded-xl bg-white/40 dark:bg-white/5 border border-white/30 dark:border-white/10"
                    style={{ fontFamily: lang === 'en' ? 'Inter' : 'Poppins' }}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="text-gray-900 dark:text-white mb-1">{activity.company}</div>
                        <div className="text-gray-600 dark:text-gray-400 mb-2">{activity.position}</div>
                        <div className="inline-block px-3 py-1 rounded-full bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300">
                          {activity.status}
                        </div>
                      </div>
                      <div className="text-gray-500 dark:text-gray-500">{activity.time}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="space-y-6">
            <div className="p-6 rounded-2xl backdrop-blur-xl bg-white/40 dark:bg-white/5 border border-white/40 dark:border-white/10">
              <h3 className="mb-4 text-gray-900 dark:text-white" style={{ fontFamily: lang === 'en' ? 'Inter' : 'Poppins' }}>
                {t.responseRate}
              </h3>
              <div className="text-4xl text-gray-900 dark:text-white mb-2">33%</div>
              <Progress value={33} className="mb-2" />
              <div className="flex items-center gap-2 text-green-600 dark:text-green-400">
                <TrendingUp className="w-4 h-4" />
                <span>+5% {lang === 'en' ? 'from last month' : 'depuis le mois dernier'}</span>
              </div>
            </div>

            <div className="p-6 rounded-2xl backdrop-blur-xl bg-white/40 dark:bg-white/5 border border-white/40 dark:border-white/10">
              <h3 className="mb-4 text-gray-900 dark:text-white" style={{ fontFamily: lang === 'en' ? 'Inter' : 'Poppins' }}>
                {t.applicationProgress}
              </h3>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between mb-1 text-gray-700 dark:text-gray-300">
                    <span>{lang === 'en' ? 'Week 1' : 'Semaine 1'}</span>
                    <span>6</span>
                  </div>
                  <Progress value={60} />
                </div>
                <div>
                  <div className="flex justify-between mb-1 text-gray-700 dark:text-gray-300">
                    <span>{lang === 'en' ? 'Week 2' : 'Semaine 2'}</span>
                    <span>8</span>
                  </div>
                  <Progress value={80} />
                </div>
                <div>
                  <div className="flex justify-between mb-1 text-gray-700 dark:text-gray-300">
                    <span>{lang === 'en' ? 'Week 3' : 'Semaine 3'}</span>
                    <span>5</span>
                  </div>
                  <Progress value={50} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
