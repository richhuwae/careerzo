import React from 'react';
import { TrendingUp, TrendingDown, Calendar, Target, Award, Clock } from 'lucide-react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface InsightsProps {
  lang: 'en' | 'fr';
}

export default function Insights({ lang }: InsightsProps) {
  const content = {
    en: {
      title: 'Insights',
      subtitle: 'Analyze your career progress and application trends',
      applicationTrends: 'Application Trends',
      responseRate: 'Response Rate by Month',
      statusDistribution: 'Application Status Distribution',
      timeToResponse: 'Average Time to Response',
      keyMetrics: 'Key Metrics',
      metrics: [
        { label: 'Total Applications', value: '24', change: '+12%', trend: 'up' },
        { label: 'Success Rate', value: '33%', change: '+5%', trend: 'up' },
        { label: 'Avg. Response Time', value: '7 days', change: '-2 days', trend: 'up' },
        { label: 'Interview Rate', value: '25%', change: '-3%', trend: 'down' }
      ]
    },
    fr: {
      title: 'Analyses',
      subtitle: 'Analysez votre progression de carrière et les tendances de candidatures',
      applicationTrends: 'Tendances des candidatures',
      responseRate: 'Taux de réponse par mois',
      statusDistribution: 'Distribution du statut des candidatures',
      timeToResponse: 'Délai moyen de réponse',
      keyMetrics: 'Métriques clés',
      metrics: [
        { label: 'Candidatures totales', value: '24', change: '+12%', trend: 'up' },
        { label: 'Taux de succès', value: '33%', change: '+5%', trend: 'up' },
        { label: 'Temps de réponse moyen', value: '7 jours', change: '-2 jours', trend: 'up' },
        { label: 'Taux d\'entretien', value: '25%', change: '-3%', trend: 'down' }
      ]
    }
  };

  const t = content[lang];

  // Chart Data
  const applicationData = [
    { month: lang === 'en' ? 'Jan' : 'Jan', applied: 8, interviews: 3, offers: 1 },
    { month: lang === 'en' ? 'Feb' : 'Fév', applied: 6, interviews: 2, offers: 0 },
    { month: lang === 'en' ? 'Mar' : 'Mar', applied: 10, interviews: 4, offers: 2 }
  ];

  const responseRateData = [
    { month: lang === 'en' ? 'Oct' : 'Oct', rate: 28 },
    { month: lang === 'en' ? 'Nov' : 'Nov', rate: 31 },
    { month: lang === 'en' ? 'Dec' : 'Déc', rate: 29 },
    { month: lang === 'en' ? 'Jan' : 'Jan', rate: 33 }
  ];

  const statusData = [
    { name: lang === 'en' ? 'Applied' : 'Candidature', value: 10, color: '#3b82f6' },
    { name: lang === 'en' ? 'Interview' : 'Entretien', value: 8, color: '#a855f7' },
    { name: lang === 'en' ? 'Offer' : 'Offre', value: 3, color: '#22c55e' },
    { name: lang === 'en' ? 'Rejected' : 'Rejeté', value: 3, color: '#ef4444' }
  ];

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

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {t.metrics.map((metric, index) => (
            <div
              key={index}
              className="p-6 rounded-2xl backdrop-blur-xl bg-white/40 dark:bg-white/5 border border-white/40 dark:border-white/10"
              style={{ fontFamily: lang === 'en' ? 'Inter' : 'Poppins' }}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-gray-600 dark:text-gray-400">{metric.label}</span>
                {metric.trend === 'up' ? (
                  <TrendingUp className="w-5 h-5 text-green-500" />
                ) : (
                  <TrendingDown className="w-5 h-5 text-red-500" />
                )}
              </div>
              <div className="text-3xl text-gray-900 dark:text-white mb-1">{metric.value}</div>
              <div className={`${metric.trend === 'up' ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                {metric.change} {lang === 'en' ? 'vs last month' : 'vs mois dernier'}
              </div>
            </div>
          ))}
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Application Trends */}
          <div className="p-6 rounded-2xl backdrop-blur-xl bg-white/40 dark:bg-white/5 border border-white/40 dark:border-white/10">
            <h3 className="mb-6 text-gray-900 dark:text-white" style={{ fontFamily: lang === 'en' ? 'Inter' : 'Poppins' }}>
              {t.applicationTrends}
            </h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={applicationData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="month" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'rgba(255,255,255,0.9)', 
                    border: 'none', 
                    borderRadius: '8px',
                    backdropFilter: 'blur(10px)'
                  }} 
                />
                <Legend />
                <Bar dataKey="applied" fill="#3b82f6" name={lang === 'en' ? 'Applied' : 'Candidature'} />
                <Bar dataKey="interviews" fill="#a855f7" name={lang === 'en' ? 'Interviews' : 'Entretiens'} />
                <Bar dataKey="offers" fill="#22c55e" name={lang === 'en' ? 'Offers' : 'Offres'} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Response Rate */}
          <div className="p-6 rounded-2xl backdrop-blur-xl bg-white/40 dark:bg-white/5 border border-white/40 dark:border-white/10">
            <h3 className="mb-6 text-gray-900 dark:text-white" style={{ fontFamily: lang === 'en' ? 'Inter' : 'Poppins' }}>
              {t.responseRate}
            </h3>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={responseRateData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="month" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'rgba(255,255,255,0.9)', 
                    border: 'none', 
                    borderRadius: '8px',
                    backdropFilter: 'blur(10px)'
                  }} 
                />
                <Line 
                  type="monotone" 
                  dataKey="rate" 
                  stroke="#a855f7" 
                  strokeWidth={3}
                  name={lang === 'en' ? 'Rate (%)' : 'Taux (%)'} 
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Status Distribution */}
          <div className="p-6 rounded-2xl backdrop-blur-xl bg-white/40 dark:bg-white/5 border border-white/40 dark:border-white/10">
            <h3 className="mb-6 text-gray-900 dark:text-white" style={{ fontFamily: lang === 'en' ? 'Inter' : 'Poppins' }}>
              {t.statusDistribution}
            </h3>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={statusData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Additional Insights */}
          <div className="p-6 rounded-2xl backdrop-blur-xl bg-white/40 dark:bg-white/5 border border-white/40 dark:border-white/10">
            <h3 className="mb-6 text-gray-900 dark:text-white" style={{ fontFamily: lang === 'en' ? 'Inter' : 'Poppins' }}>
              {t.timeToResponse}
            </h3>
            <div className="space-y-4">
              {[
                { company: 'TechCorp', days: 5, icon: Target },
                { company: 'StartupXYZ', days: 7, icon: Clock },
                { company: 'InnovateLab', days: 3, icon: Award }
              ].map((item, index) => (
                <div 
                  key={index} 
                  className="flex items-center justify-between p-4 rounded-xl bg-white/40 dark:bg-white/10"
                  style={{ fontFamily: lang === 'en' ? 'Inter' : 'Poppins' }}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                      <item.icon className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-gray-900 dark:text-white">{item.company}</span>
                  </div>
                  <span className="text-gray-600 dark:text-gray-400">
                    {item.days} {lang === 'en' ? 'days' : 'jours'}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-6 p-4 rounded-xl bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30">
              <p className="text-gray-700 dark:text-gray-300" style={{ fontFamily: lang === 'en' ? 'Inter' : 'Poppins' }}>
                💡 {lang === 'en' 
                  ? 'Tip: Companies that respond within 5 days have a 40% higher conversion rate to interviews.'
                  : 'Conseil: Les entreprises qui répondent dans les 5 jours ont un taux de conversion en entretiens supérieur de 40%.'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
