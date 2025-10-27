import React, { useState } from 'react';
import { Search, MapPin, Briefcase, Clock, Bookmark, ExternalLink } from 'lucide-react';
import { Badge } from './ui/badge';

interface JobDiscoveryProps {
  lang: 'en' | 'fr';
}

export default function JobDiscovery({ lang }: JobDiscoveryProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const content = {
    en: {
      title: 'Job Discovery',
      subtitle: 'Find opportunities tailored to your profile',
      search: 'Search jobs, companies, or keywords...',
      recommended: 'Recommended for You',
      trending: 'Trending Jobs',
      jobs: [
        {
          company: 'Google',
          position: 'Software Engineer',
          location: 'Mountain View, CA',
          type: 'Full-time',
          posted: '2 days ago',
          match: '95%',
          tags: ['React', 'TypeScript', 'Node.js']
        },
        {
          company: 'Microsoft',
          position: 'Cloud Solutions Architect',
          location: 'Seattle, WA',
          type: 'Full-time',
          posted: '1 week ago',
          match: '88%',
          tags: ['Azure', 'DevOps', 'Python']
        },
        {
          company: 'Amazon',
          position: 'Product Designer',
          location: 'Remote',
          type: 'Contract',
          posted: '3 days ago',
          match: '82%',
          tags: ['Figma', 'UI/UX', 'Design Systems']
        },
        {
          company: 'Meta',
          position: 'Data Engineer',
          location: 'Menlo Park, CA',
          type: 'Full-time',
          posted: '5 days ago',
          match: '90%',
          tags: ['SQL', 'Spark', 'Data Pipelines']
        },
        {
          company: 'Apple',
          position: 'iOS Developer',
          location: 'Cupertino, CA',
          type: 'Full-time',
          posted: '1 day ago',
          match: '93%',
          tags: ['Swift', 'SwiftUI', 'iOS']
        },
        {
          company: 'Netflix',
          position: 'Backend Engineer',
          location: 'Los Gatos, CA',
          type: 'Full-time',
          posted: '4 days ago',
          match: '87%',
          tags: ['Java', 'Microservices', 'AWS']
        }
      ]
    },
    fr: {
      title: 'Découverte d\'emplois',
      subtitle: 'Trouvez des opportunités adaptées à votre profil',
      search: 'Rechercher des emplois, entreprises ou mots-clés...',
      recommended: 'Recommandé pour vous',
      trending: 'Emplois tendance',
      jobs: [
        {
          company: 'Google',
          position: 'Ingénieur logiciel',
          location: 'Mountain View, CA',
          type: 'Temps plein',
          posted: 'il y a 2 jours',
          match: '95%',
          tags: ['React', 'TypeScript', 'Node.js']
        },
        {
          company: 'Microsoft',
          position: 'Architecte de solutions cloud',
          location: 'Seattle, WA',
          type: 'Temps plein',
          posted: 'il y a 1 semaine',
          match: '88%',
          tags: ['Azure', 'DevOps', 'Python']
        },
        {
          company: 'Amazon',
          position: 'Designer de produit',
          location: 'À distance',
          type: 'Contrat',
          posted: 'il y a 3 jours',
          match: '82%',
          tags: ['Figma', 'UI/UX', 'Design Systems']
        },
        {
          company: 'Meta',
          position: 'Ingénieur de données',
          location: 'Menlo Park, CA',
          type: 'Temps plein',
          posted: 'il y a 5 jours',
          match: '90%',
          tags: ['SQL', 'Spark', 'Data Pipelines']
        },
        {
          company: 'Apple',
          position: 'Développeur iOS',
          location: 'Cupertino, CA',
          type: 'Temps plein',
          posted: 'il y a 1 jour',
          match: '93%',
          tags: ['Swift', 'SwiftUI', 'iOS']
        },
        {
          company: 'Netflix',
          position: 'Ingénieur Backend',
          location: 'Los Gatos, CA',
          type: 'Temps plein',
          posted: 'il y a 4 jours',
          match: '87%',
          tags: ['Java', 'Microservices', 'AWS']
        }
      ]
    }
  };

  const t = content[lang];

  const getMatchColor = (match: string) => {
    const value = parseInt(match);
    if (value >= 90) return 'text-green-600 dark:text-green-400';
    if (value >= 80) return 'text-blue-600 dark:text-blue-400';
    return 'text-purple-600 dark:text-purple-400';
  };

  // Filter jobs based on search term
  const filteredJobs = t.jobs.filter(job => {
    if (!searchTerm) return true;
    
    const searchLower = searchTerm.toLowerCase();
    return (
      job.company.toLowerCase().includes(searchLower) ||
      job.position.toLowerCase().includes(searchLower) ||
      job.location.toLowerCase().includes(searchLower) ||
      job.type.toLowerCase().includes(searchLower) ||
      job.tags.some(tag => tag.toLowerCase().includes(searchLower))
    );
  });

  return (
    <div className="min-h-screen px-6 py-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="mb-2 text-gray-900 dark:text-white" style={{ fontFamily: lang === 'en' ? 'Inter' : 'Poppins' }}>
            {t.title}
          </h1>
          <p className="text-gray-600 dark:text-gray-400" style={{ fontFamily: lang === 'en' ? 'Inter' : 'Poppins' }}>
            {t.subtitle}
          </p>
        </div>

        {/* Search Bar */}
        <div className="mb-8 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder={t.search}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-4 rounded-xl backdrop-blur-xl bg-white/40 dark:bg-white/5 border border-white/40 dark:border-white/10 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
            style={{ fontFamily: lang === 'en' ? 'Inter' : 'Poppins' }}
          />
        </div>

        {/* Section Title */}
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-gray-900 dark:text-white" style={{ fontFamily: lang === 'en' ? 'Inter' : 'Poppins' }}>
            {searchTerm ? (lang === 'en' ? 'Search Results' : 'Résultats de recherche') : t.recommended}
          </h2>
          {searchTerm && (
            <span className="text-gray-600 dark:text-gray-400" style={{ fontFamily: lang === 'en' ? 'Inter' : 'Poppins' }}>
              {filteredJobs.length} {lang === 'en' ? 'jobs found' : 'emplois trouvés'}
            </span>
          )}
        </div>

        {/* Jobs Grid */}
        {filteredJobs.length === 0 ? (
          <div className="p-12 rounded-2xl backdrop-blur-xl bg-white/40 dark:bg-white/5 border border-white/40 dark:border-white/10 text-center">
            <p className="text-gray-600 dark:text-gray-400" style={{ fontFamily: lang === 'en' ? 'Inter' : 'Poppins' }}>
              {lang === 'en' ? 'No jobs found matching your search.' : 'Aucun emploi trouvé correspondant à votre recherche.'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredJobs.map((job, index) => (
            <div
              key={index}
              className="p-6 rounded-2xl backdrop-blur-xl bg-white/40 dark:bg-white/5 border border-white/40 dark:border-white/10 hover:bg-white/50 dark:hover:bg-white/10 transition-all hover:scale-105"
              style={{ fontFamily: lang === 'en' ? 'Inter' : 'Poppins' }}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-gray-900 dark:text-white mb-1">{job.company}</h3>
                  <p className="text-gray-700 dark:text-gray-300">{job.position}</p>
                </div>
                <button className="p-2 rounded-lg hover:bg-white/30 dark:hover:bg-white/10 transition-all">
                  <Bookmark className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                </button>
              </div>

              <div className="space-y-2 mb-4 text-gray-600 dark:text-gray-400">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  {job.location}
                </div>
                <div className="flex items-center gap-2">
                  <Briefcase className="w-4 h-4" />
                  {job.type}
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  {job.posted}
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mb-4">
                {job.tags.map((tag, i) => (
                  <Badge key={i} className="bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300">
                    {tag}
                  </Badge>
                ))}
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-white/30 dark:border-white/10">
                <div className="flex items-center gap-2">
                  <span className="text-gray-600 dark:text-gray-400">{lang === 'en' ? 'Match:' : 'Correspondance:'}</span>
                  <span className={`${getMatchColor(job.match)}`}>{job.match}</span>
                </div>
                <button className="p-2 rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:from-purple-700 hover:to-pink-700 transition-all">
                  <ExternalLink className="w-4 h-4" />
                </button>
              </div>
            </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
