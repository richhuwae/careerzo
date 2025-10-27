import React, { useState } from 'react';
import { Sparkles, Target, TrendingUp, Search, CheckCircle, Brain, Users, Award, ArrowRight, Star, Play, Menu, X, Sun, Moon, Globe, Briefcase, Clock, FileText, BarChart3, Zap } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import CareerZoLogo from './CareerZoLogo';
import { SignInDialog, SignUpDialog } from './AuthDialogs';

interface OnboardingProps {
  onGetStarted: () => void;
  lang: 'en' | 'fr';
  onLanguageToggle: () => void;
}

export default function Onboarding({ onGetStarted, lang, onLanguageToggle }: OnboardingProps) {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [signInOpen, setSignInOpen] = useState(false);
  const [signUpOpen, setSignUpOpen] = useState(false);

  const content = {
    en: {
      // Header Navigation
      nav: {
        features: 'Features',
        howItWorks: 'How It Works',
        community: 'Community',
        resources: 'Resources',
        signIn: 'Sign In',
        startFree: 'Start Free'
      },

      // Hero Section
      hero: {
        headline: 'The AI Career Companion for Everyone.',
        subheadline: 'From first jobs to career changes — CareerZo helps you track, learn, and grow with confidence.',
        ctaPrimary: 'Start Free Today',
        ctaSecondary: 'Watch Demo 🎥',
        altText: 'Screenshot of CareerZo dashboard showing progress tracking and AI suggestions'
      },

      // How It Works
      journey: {
        title: 'Your Career Journey, Simplified.',
        steps: [
          { 
            icon: Briefcase, 
            title: 'Track', 
            titleFull: 'Suivre',
            desc: 'Manage all applications in one place.' 
          },
          { 
            icon: Sparkles, 
            title: 'Optimize', 
            titleFull: 'Optimiser',
            desc: 'Get AI-powered feedback & reminders.' 
          },
          { 
            icon: Search, 
            title: 'Discover', 
            titleFull: 'Découvrir',
            desc: 'Find curated jobs & career insights.' 
          },
          { 
            icon: Award, 
            title: 'Celebrate', 
            titleFull: 'Célébrer',
            desc: 'Land the offer 🎉' 
          }
        ]
      },

      // Core Features
      features: {
        title: 'All the Tools You Need, in One Place.',
        subtitle: 'For students, parents, and career changers.',
        cards: [
          {
            icon: Target,
            title: 'Track',
            desc: 'Job tracker, reminders, contact manager.',
            tagline: 'For students, parents, and career changers.'
          },
          {
            icon: TrendingUp,
            title: 'Optimize',
            desc: 'Resume & skill suggestions, analytics.',
            tagline: 'Personalized for your unique path.'
          },
          {
            icon: Search,
            title: 'Discover',
            desc: 'Personalized job feed & growth tips.',
            tagline: 'Opportunities that match your goals.'
          }
        ]
      },

      // Career Score
      careerScore: {
        title: 'Grow Your Career Smarter.',
        subtitle: 'Your AI dashboard shows a personalized CareerZo Score, skill trends, and weekly progress.',
        scoreLabel: 'Your CareerZo Score',
        trendingUp: 'Trending Up',
        skillsLabel: 'Top Skills'
      },

      // Testimonials
      testimonials: {
        title: 'Stories from Our Community.',
        voices: [
          {
            name: 'Sofia',
            age: '23',
            role: 'Data student',
            flag: '🇫🇷',
            quote: 'CareerZo kept me on track and confident before graduation.',
            image: 'https://images.unsplash.com/photo-1758598304332-94b40ce7c7b4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMHByb2Zlc3Npb25hbCUyMHdvbWFuJTIwY29uZmlkZW50fGVufDF8fHx8MTc2MTQ5ODE3M3ww&ixlib=rb-4.1.0&q=80&w=1080'
          },
          {
            name: 'Jean',
            age: '47',
            role: 'Career changer',
            flag: '🇧🇪',
            quote: 'I used CareerZo to restart my career after 20 years in logistics.',
            image: 'https://images.unsplash.com/photo-1758520144555-af04bf9ad3e2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXJlZXIlMjBjaGFuZ2UlMjBwcm9mZXNzaW9uYWx8ZW58MXx8fHwxNzYxNDk4MTczfDA&ixlib=rb-4.1.0&q=80&w=1080'
          },
          {
            name: 'Amina',
            age: '31',
            role: 'Mother & marketer',
            flag: '🇲🇦',
            quote: 'Finally a tool that understands my pace and life.',
            image: 'https://images.unsplash.com/photo-1758270704262-ecc82b23dc37?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaXZlcnNlJTIwc3R1ZGVudHMlMjBzdWNjZXNzfGVufDF8fHx8MTc2MTQ5ODE3NHww&ixlib=rb-4.1.0&q=80&w=1080'
          }
        ]
      },

      // Final CTA
      finalCta: {
        headline: 'Ready to Simplify Your Career Journey?',
        subtext: 'Join thousands of students and professionals using AI to stay organized and motivated.',
        ctaPrimary: 'Start Free Today',
        ctaSecondary: 'Watch Demo 🎥'
      },

      // Footer
      footer: {
        product: {
          title: 'Product',
          links: ['Features', 'Pricing', 'Demo', 'FAQs']
        },
        resources: {
          title: 'Resources',
          links: ['Blog', 'Career Tips', 'Templates', 'Policies']
        },
        community: {
          title: 'Community',
          links: ['LinkedIn', 'Instagram', 'TikTok', 'X']
        },
        newsletter: 'Stay updated',
        newsletterPlaceholder: 'Enter your email',
        subscribe: 'Subscribe',
        copyright: '© 2025 CareerZo Labs | All Rights Reserved'
      }
    },
    fr: {
      // Header Navigation
      nav: {
        features: 'Fonctionnalités',
        howItWorks: 'Comment ça marche',
        community: 'Communauté',
        resources: 'Ressources',
        signIn: 'Connexion',
        startFree: 'Commencer gratuitement'
      },

      // Hero Section
      hero: {
        headline: 'Le compagnon de carrière IA pour tous.',
        subheadline: 'Du premier emploi à la reconversion — CareerZo vous aide à suivre, apprendre et évoluer en toute confiance.',
        ctaPrimary: 'Commencez gratuitement aujourd\'hui',
        ctaSecondary: 'Regarder la démo 🎥',
        altText: 'Capture d\'écran du tableau de bord CareerZo montrant le suivi des progrès et les suggestions IA'
      },

      // How It Works
      journey: {
        title: 'Votre parcours professionnel, simplifié.',
        steps: [
          { 
            icon: Briefcase, 
            title: 'Suivre',
            titleFull: 'Suivre',
            desc: 'Gérez toutes vos candidatures au même endroit.' 
          },
          { 
            icon: Sparkles, 
            title: 'Optimiser',
            titleFull: 'Optimiser',
            desc: 'Recevez des retours IA et des rappels.' 
          },
          { 
            icon: Search, 
            title: 'Découvrir',
            titleFull: 'Découvrir',
            desc: 'Trouvez des emplois et conseils personnalisés.' 
          },
          { 
            icon: Award, 
            title: 'Célébrer',
            titleFull: 'Célébrer',
            desc: 'Décrochez l\'offre 🎉' 
          }
        ]
      },

      // Core Features
      features: {
        title: 'Tous vos outils de carrière, au même endroit.',
        subtitle: 'Pour les étudiants, les parents et les personnes en reconversion.',
        cards: [
          {
            icon: Target,
            title: 'Suivre',
            desc: 'Suivi d\'emplois, rappels, gestionnaire de contacts.',
            tagline: 'Pour les étudiants, les parents et les personnes en reconversion.'
          },
          {
            icon: TrendingUp,
            title: 'Optimiser',
            desc: 'Suggestions de CV et compétences, analyses.',
            tagline: 'Personnalisé pour votre parcours unique.'
          },
          {
            icon: Search,
            title: 'Découvrir',
            desc: 'Fil d\'emplois personnalisé et conseils de croissance.',
            tagline: 'Des opportunités qui correspondent à vos objectifs.'
          }
        ]
      },

      // Career Score
      careerScore: {
        title: 'Faites évoluer votre carrière plus intelligemment.',
        subtitle: 'Votre tableau de bord IA affiche un score CareerZo personnalisé, vos tendances de compétences et votre progression hebdomadaire.',
        scoreLabel: 'Votre score CareerZo',
        trendingUp: 'En hausse',
        skillsLabel: 'Compétences principales'
      },

      // Testimonials
      testimonials: {
        title: 'Témoignages de notre communauté.',
        voices: [
          {
            name: 'Sofia',
            age: '23',
            role: 'Étudiante en données',
            flag: '🇫🇷',
            quote: 'CareerZo m\'a gardée sur la bonne voie et confiante avant l\'obtention de mon diplôme.',
            image: 'https://images.unsplash.com/photo-1758598304332-94b40ce7c7b4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMHByb2Zlc3Npb25hbCUyMHdvbWFuJTIwY29uZmlkZW50fGVufDF8fHx8MTc2MTQ5ODE3M3ww&ixlib=rb-4.1.0&q=80&w=1080'
          },
          {
            name: 'Jean',
            age: '47',
            role: 'En reconversion',
            flag: '🇧🇪',
            quote: 'J\'ai utilisé CareerZo pour redémarrer ma carrière après 20 ans dans la logistique.',
            image: 'https://images.unsplash.com/photo-1758520144555-af04bf9ad3e2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXJlZXIlMjBjaGFuZ2UlMjBwcm9mZXNzaW9uYWx8ZW58MXx8fHwxNzYxNDk4MTczfDA&ixlib=rb-4.1.0&q=80&w=1080'
          },
          {
            name: 'Amina',
            age: '31',
            role: 'Mère & marketeur',
            flag: '🇲🇦',
            quote: 'Enfin un outil qui comprend mon rythme et ma vie.',
            image: 'https://images.unsplash.com/photo-1758270704262-ecc82b23dc37?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaXZlcnNlJTIwc3R1ZGVudHMlMjBzdWNjZXNzfGVufDF8fHx8MTc2MTQ5ODE3NHww&ixlib=rb-4.1.0&q=80&w=1080'
          }
        ]
      },

      // Final CTA
      finalCta: {
        headline: 'Prêt·e à simplifier votre parcours professionnel ?',
        subtext: 'Rejoignez des milliers d\'étudiants et de professionnels qui utilisent l\'IA pour rester organisés et motivés.',
        ctaPrimary: 'Commencez gratuitement aujourd\'hui',
        ctaSecondary: 'Regarder la démo 🎥'
      },

      // Footer
      footer: {
        product: {
          title: 'Produit',
          links: ['Fonctionnalités', 'Tarifs', 'Démo', 'FAQ']
        },
        resources: {
          title: 'Ressources',
          links: ['Blog', 'Conseils carrière', 'Modèles', 'Politiques']
        },
        community: {
          title: 'Communauté',
          links: ['LinkedIn', 'Instagram', 'TikTok', 'X']
        },
        newsletter: 'Restez informé·e',
        newsletterPlaceholder: 'Entrez votre email',
        subscribe: 'S\'abonner',
        copyright: '© 2025 CareerZo Labs | Tous droits réservés'
      }
    }
  };

  const t = content[lang];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 dark:from-gray-900 dark:via-purple-900/20 dark:to-blue-900/20">
      {/* Sticky Header */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-white/70 dark:bg-gray-900/70 border-b border-white/40 dark:border-white/10 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <CareerZoLogo size="md" />
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8" style={{ fontFamily: lang === 'en' ? 'Inter' : 'Poppins' }}>
              <a href="#features" className="text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 transition-colors">{t.nav.features}</a>
              <a href="#how-it-works" className="text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 transition-colors">{t.nav.howItWorks}</a>
              <a href="#community" className="text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 transition-colors">{t.nav.community}</a>
              <a href="#resources" className="text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 transition-colors">{t.nav.resources}</a>
            </nav>

            {/* Right Side Actions */}
            <div className="flex items-center gap-4">
              {/* Language Toggle */}
              <button
                onClick={onLanguageToggle}
                className="p-2 rounded-lg hover:bg-purple-100 dark:hover:bg-purple-900/30 transition-colors"
                aria-label="Toggle language"
              >
                <Globe className="w-5 h-5 text-gray-700 dark:text-gray-300" />
              </button>

              {/* Theme Toggle */}
              <button
                onClick={() => setIsDarkMode(!isDarkMode)}
                className="p-2 rounded-lg hover:bg-purple-100 dark:hover:bg-purple-900/30 transition-colors"
                aria-label="Toggle theme"
              >
                {isDarkMode ? (
                  <Sun className="w-5 h-5 text-gray-700 dark:text-gray-300" />
                ) : (
                  <Moon className="w-5 h-5 text-gray-700 dark:text-gray-300" />
                )}
              </button>

              {/* Sign In - Desktop */}
              <button 
                onClick={() => setSignInOpen(true)}
                className="hidden lg:block text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 transition-colors" 
                style={{ fontFamily: lang === 'en' ? 'Inter' : 'Poppins' }}
              >
                {t.nav.signIn}
              </button>

              {/* Start Free CTA - Desktop */}
              <button
                onClick={() => setSignUpOpen(true)}
                className="hidden lg:block px-6 py-2 rounded-xl bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 text-white hover:shadow-lg transition-all"
                style={{ fontFamily: lang === 'en' ? 'Inter' : 'Poppins' }}
              >
                {t.nav.startFree}
              </button>

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 rounded-lg hover:bg-purple-100 dark:hover:bg-purple-900/30 transition-colors"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? (
                  <X className="w-6 h-6 text-gray-700 dark:text-gray-300" />
                ) : (
                  <Menu className="w-6 h-6 text-gray-700 dark:text-gray-300" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="lg:hidden pt-4 pb-2 space-y-3" style={{ fontFamily: lang === 'en' ? 'Inter' : 'Poppins' }}>
              <a href="#features" className="block py-2 text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400">{t.nav.features}</a>
              <a href="#how-it-works" className="block py-2 text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400">{t.nav.howItWorks}</a>
              <a href="#community" className="block py-2 text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400">{t.nav.community}</a>
              <a href="#resources" className="block py-2 text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400">{t.nav.resources}</a>
              <button 
                onClick={() => setSignInOpen(true)}
                className="block w-full text-left py-2 text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400"
              >
                {t.nav.signIn}
              </button>
              <button
                onClick={() => setSignUpOpen(true)}
                className="block w-full px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 text-white text-center"
              >
                {t.nav.startFree}
              </button>
            </div>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section className="px-6 py-20 lg:py-32">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="text-center lg:text-left">
              <h1 className="mb-6 text-gray-900 dark:text-white text-4xl md:text-5xl lg:text-6xl" style={{ fontFamily: lang === 'en' ? 'Inter' : 'Poppins' }}>
                {t.hero.headline}
              </h1>

              <p className="text-xl text-gray-700 dark:text-gray-300 mb-8 max-w-2xl mx-auto lg:mx-0" style={{ fontFamily: lang === 'en' ? 'Inter' : 'Poppins' }}>
                {t.hero.subheadline}
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8">
                <button
                  onClick={() => setSignUpOpen(true)}
                  className="px-8 py-4 rounded-xl bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 text-white hover:shadow-xl transition-all transform hover:scale-105 flex items-center justify-center gap-2"
                  style={{ fontFamily: lang === 'en' ? 'Inter' : 'Poppins' }}
                >
                  {t.hero.ctaPrimary}
                  <ArrowRight className="w-5 h-5" />
                </button>
                <button
                  className="px-8 py-4 rounded-xl backdrop-blur-xl bg-white/60 dark:bg-white/10 border border-white/60 dark:border-white/20 text-gray-900 dark:text-white hover:bg-white/80 dark:hover:bg-white/20 transition-all flex items-center justify-center gap-2"
                  style={{ fontFamily: lang === 'en' ? 'Inter' : 'Poppins' }}
                >
                  <Play className="w-5 h-5" />
                  {t.hero.ctaSecondary}
                </button>
              </div>
            </div>

            {/* Right Visual */}
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden backdrop-blur-xl bg-white/40 dark:bg-white/10 border border-white/60 dark:border-white/20 p-4 shadow-2xl">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1758876202980-0a28b744fb24?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBkYXNoYm9hcmQlMjBhbmFseXRpY3N8ZW58MXx8fHwxNzYxNDk4MTc0fDA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt={t.hero.altText}
                  className="w-full h-auto rounded-xl"
                />
              </div>

              {/* Floating Progress Card */}
              <div className="absolute -bottom-6 -left-6 p-4 rounded-xl backdrop-blur-xl bg-white/80 dark:bg-gray-800/80 border border-white/60 dark:border-white/20 shadow-xl">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="text-sm text-gray-600 dark:text-gray-400" style={{ fontFamily: lang === 'en' ? 'Inter' : 'Poppins' }}>
                      {lang === 'en' ? 'Applied → Interview' : 'Candidature → Entretien'}
                    </div>
                    <div className="text-2xl text-gray-900 dark:text-white">3 {lang === 'en' ? 'moves' : 'progressions'}</div>
                  </div>
                </div>
              </div>

              {/* Floating AI Tip Card */}
              <div className="absolute -top-4 -right-4 p-3 rounded-xl backdrop-blur-xl bg-purple-100/80 dark:bg-purple-900/80 border border-purple-200 dark:border-purple-800/30 shadow-lg max-w-[200px]">
                <div className="flex items-start gap-2">
                  <Brain className="w-5 h-5 text-purple-600 dark:text-purple-400 flex-shrink-0" />
                  <p className="text-sm text-purple-900 dark:text-purple-100" style={{ fontFamily: lang === 'en' ? 'Inter' : 'Poppins' }}>
                    {lang === 'en' ? 'AI Tip: Follow up in 3 days!' : 'Conseil IA: Relancez dans 3 jours!'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Journey */}
      <section id="how-it-works" className="px-6 py-20 bg-white/50 dark:bg-gray-900/50 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="mb-4 text-gray-900 dark:text-white text-3xl md:text-4xl lg:text-5xl" style={{ fontFamily: lang === 'en' ? 'Inter' : 'Poppins' }}>
              {t.journey.title}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {t.journey.steps.map((step, index) => (
              <div
                key={index}
                className="relative text-center"
              >
                {/* Connector Line - Desktop */}
                {index < t.journey.steps.length - 1 && (
                  <div className="hidden lg:block absolute top-16 left-1/2 w-full h-0.5 bg-gradient-to-r from-purple-300 via-pink-300 to-blue-300 dark:from-purple-700 dark:via-pink-700 dark:to-blue-700" />
                )}

                <div className="relative z-10 p-6 rounded-2xl backdrop-blur-xl bg-white/60 dark:bg-white/5 border border-white/60 dark:border-white/20 hover:scale-105 transition-all">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-xl bg-gradient-to-br from-purple-500 via-pink-500 to-blue-500 flex items-center justify-center">
                    <step.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="mb-2 text-xl text-gray-900 dark:text-white" style={{ fontFamily: lang === 'en' ? 'Inter' : 'Poppins' }}>
                    {step.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400" style={{ fontFamily: lang === 'en' ? 'Inter' : 'Poppins' }}>
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Features */}
      <section id="features" className="px-6 py-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="mb-4 text-gray-900 dark:text-white text-3xl md:text-4xl lg:text-5xl" style={{ fontFamily: lang === 'en' ? 'Inter' : 'Poppins' }}>
              {t.features.title}
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400" style={{ fontFamily: lang === 'en' ? 'Inter' : 'Poppins' }}>
              {t.features.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {t.features.cards.map((card, index) => (
              <div
                key={index}
                className="p-8 rounded-2xl backdrop-blur-xl bg-gradient-to-br from-white/60 to-white/40 dark:from-white/10 dark:to-white/5 border border-white/60 dark:border-white/20 hover:scale-105 transition-all shadow-lg"
              >
                <div className="w-16 h-16 mb-6 rounded-xl bg-gradient-to-br from-purple-500 via-pink-500 to-blue-500 flex items-center justify-center">
                  <card.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="mb-3 text-2xl text-gray-900 dark:text-white" style={{ fontFamily: lang === 'en' ? 'Inter' : 'Poppins' }}>
                  {card.title}
                </h3>
                <p className="mb-4 text-gray-700 dark:text-gray-300" style={{ fontFamily: lang === 'en' ? 'Inter' : 'Poppins' }}>
                  {card.desc}
                </p>
                <p className="text-sm text-purple-600 dark:text-purple-400 italic" style={{ fontFamily: lang === 'en' ? 'Inter' : 'Poppins' }}>
                  {card.tagline}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Career Score Section */}
      <section className="px-6 py-20 bg-white/50 dark:bg-gray-900/50 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left - Text */}
            <div>
              <h2 className="mb-6 text-gray-900 dark:text-white text-3xl md:text-4xl lg:text-5xl" style={{ fontFamily: lang === 'en' ? 'Inter' : 'Poppins' }}>
                {t.careerScore.title}
              </h2>
              <p className="text-xl text-gray-700 dark:text-gray-300 mb-8" style={{ fontFamily: lang === 'en' ? 'Inter' : 'Poppins' }}>
                {t.careerScore.subtitle}
              </p>

              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-6 h-6 text-green-500" />
                  <span className="text-gray-700 dark:text-gray-300" style={{ fontFamily: lang === 'en' ? 'Inter' : 'Poppins' }}>
                    {lang === 'en' ? 'Personalized career insights' : 'Analyses de carrière personnalisées'}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-6 h-6 text-green-500" />
                  <span className="text-gray-700 dark:text-gray-300" style={{ fontFamily: lang === 'en' ? 'Inter' : 'Poppins' }}>
                    {lang === 'en' ? 'Skill trend tracking' : 'Suivi des tendances de compétences'}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-6 h-6 text-green-500" />
                  <span className="text-gray-700 dark:text-gray-300" style={{ fontFamily: lang === 'en' ? 'Inter' : 'Poppins' }}>
                    {lang === 'en' ? 'Weekly progress updates' : 'Mises à jour hebdomadaires'}
                  </span>
                </div>
              </div>
            </div>

            {/* Right - Score Card */}
            <div className="relative">
              <div className="p-8 rounded-2xl backdrop-blur-xl bg-gradient-to-br from-purple-100/80 via-pink-100/80 to-blue-100/80 dark:from-purple-900/40 dark:via-pink-900/40 dark:to-blue-900/40 border border-white/60 dark:border-white/20 shadow-2xl">
                <div className="text-center mb-8">
                  <p className="text-gray-600 dark:text-gray-400 mb-2" style={{ fontFamily: lang === 'en' ? 'Inter' : 'Poppins' }}>
                    {t.careerScore.scoreLabel}
                  </p>
                  <div className="text-7xl text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 mb-2">
                    83
                  </div>
                  <div className="text-gray-500 dark:text-gray-400">/100</div>
                  <div className="flex items-center justify-center gap-2 mt-4 text-green-600 dark:text-green-400">
                    <TrendingUp className="w-5 h-5" />
                    <span style={{ fontFamily: lang === 'en' ? 'Inter' : 'Poppins' }}>{t.careerScore.trendingUp} +12%</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-2" style={{ fontFamily: lang === 'en' ? 'Inter' : 'Poppins' }}>
                    {t.careerScore.skillsLabel}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {['React', 'TypeScript', 'Python', 'Leadership', 'Analytics'].map((skill, i) => (
                      <span
                        key={i}
                        className="px-4 py-2 rounded-full bg-white/60 dark:bg-white/10 text-gray-700 dark:text-gray-300 border border-white/60 dark:border-white/20"
                        style={{ fontFamily: lang === 'en' ? 'Inter' : 'Poppins' }}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="community" className="px-6 py-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="mb-4 text-gray-900 dark:text-white text-3xl md:text-4xl lg:text-5xl" style={{ fontFamily: lang === 'en' ? 'Inter' : 'Poppins' }}>
              {t.testimonials.title}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {t.testimonials.voices.map((voice, index) => (
              <div
                key={index}
                className="p-6 rounded-2xl backdrop-blur-xl bg-gradient-to-br from-white/60 to-white/40 dark:from-white/10 dark:to-white/5 border border-white/60 dark:border-white/20 hover:scale-105 transition-all shadow-lg"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-purple-500">
                    <ImageWithFallback
                      src={voice.image}
                      alt={`${voice.name}, ${voice.role}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="text-gray-900 dark:text-white" style={{ fontFamily: lang === 'en' ? 'Inter' : 'Poppins' }}>
                      {voice.name}, {voice.age} {voice.flag}
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400" style={{ fontFamily: lang === 'en' ? 'Inter' : 'Poppins' }}>
                      {voice.role}
                    </p>
                  </div>
                </div>

                <div className="flex gap-1 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>

                <p className="text-gray-700 dark:text-gray-300 italic" style={{ fontFamily: lang === 'en' ? 'Inter' : 'Poppins' }}>
                  "{voice.quote}"
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="px-6 py-20 bg-gradient-to-br from-purple-100 via-pink-100 to-blue-100 dark:from-purple-900/40 dark:via-pink-900/40 dark:to-blue-900/40 backdrop-blur-xl relative overflow-hidden">
        {/* Subtle confetti animation background */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-10 left-10 w-3 h-3 bg-purple-400 rounded-full animate-bounce" />
          <div className="absolute top-20 right-20 w-2 h-2 bg-pink-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
          <div className="absolute bottom-20 left-1/4 w-3 h-3 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }} />
          <div className="absolute bottom-10 right-1/3 w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '0.6s' }} />
        </div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="mb-6 text-gray-900 dark:text-white text-3xl md:text-4xl lg:text-5xl" style={{ fontFamily: lang === 'en' ? 'Inter' : 'Poppins' }}>
            {t.finalCta.headline}
          </h2>

          <p className="text-xl text-gray-700 dark:text-gray-300 mb-10" style={{ fontFamily: lang === 'en' ? 'Inter' : 'Poppins' }}>
            {t.finalCta.subtext}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => setSignUpOpen(true)}
              className="px-10 py-5 rounded-xl bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 text-white text-lg hover:shadow-2xl transition-all transform hover:scale-105 flex items-center justify-center gap-2"
              style={{ fontFamily: lang === 'en' ? 'Inter' : 'Poppins' }}
            >
              {t.finalCta.ctaPrimary}
              <ArrowRight className="w-6 h-6" />
            </button>
            <button
              className="px-10 py-5 rounded-xl backdrop-blur-xl bg-white/80 dark:bg-white/20 border border-white/60 dark:border-white/30 text-gray-900 dark:text-white text-lg hover:bg-white dark:hover:bg-white/30 transition-all flex items-center justify-center gap-2"
              style={{ fontFamily: lang === 'en' ? 'Inter' : 'Poppins' }}
            >
              <Play className="w-6 h-6" />
              {t.finalCta.ctaSecondary}
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="resources" className="px-6 py-16 bg-white/50 dark:bg-gray-900/50 backdrop-blur-xl border-t border-white/40 dark:border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            {/* Logo & Description */}
            <div className="md:col-span-1">
              <CareerZoLogo size="md" />
              <p className="mt-4 text-gray-600 dark:text-gray-400" style={{ fontFamily: lang === 'en' ? 'Inter' : 'Poppins' }}>
                {lang === 'en' 
                  ? 'Your AI career companion for everyone.' 
                  : 'Votre compagnon de carrière IA pour tous.'}
              </p>
            </div>

            {/* Product Links */}
            <div>
              <h4 className="mb-4 text-gray-900 dark:text-white" style={{ fontFamily: lang === 'en' ? 'Inter' : 'Poppins' }}>
                {t.footer.product.title}
              </h4>
              <ul className="space-y-2">
                {t.footer.product.links.map((link, i) => (
                  <li key={i}>
                    <a href="#" className="text-gray-600 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400 transition-colors" style={{ fontFamily: lang === 'en' ? 'Inter' : 'Poppins' }}>
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Resources Links */}
            <div>
              <h4 className="mb-4 text-gray-900 dark:text-white" style={{ fontFamily: lang === 'en' ? 'Inter' : 'Poppins' }}>
                {t.footer.resources.title}
              </h4>
              <ul className="space-y-2">
                {t.footer.resources.links.map((link, i) => (
                  <li key={i}>
                    <a href="#" className="text-gray-600 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400 transition-colors" style={{ fontFamily: lang === 'en' ? 'Inter' : 'Poppins' }}>
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Community Links */}
            <div>
              <h4 className="mb-4 text-gray-900 dark:text-white" style={{ fontFamily: lang === 'en' ? 'Inter' : 'Poppins' }}>
                {t.footer.community.title}
              </h4>
              <ul className="space-y-2">
                {t.footer.community.links.map((link, i) => (
                  <li key={i}>
                    <a href="#" className="text-gray-600 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400 transition-colors" style={{ fontFamily: lang === 'en' ? 'Inter' : 'Poppins' }}>
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Newsletter */}
          <div className="mb-12 p-6 rounded-2xl backdrop-blur-xl bg-gradient-to-r from-purple-100/60 via-pink-100/60 to-blue-100/60 dark:from-purple-900/20 dark:via-pink-900/20 dark:to-blue-900/20 border border-white/60 dark:border-white/20">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div>
                <h4 className="text-gray-900 dark:text-white mb-1" style={{ fontFamily: lang === 'en' ? 'Inter' : 'Poppins' }}>
                  {t.footer.newsletter}
                </h4>
                <p className="text-gray-600 dark:text-gray-400" style={{ fontFamily: lang === 'en' ? 'Inter' : 'Poppins' }}>
                  {lang === 'en' 
                    ? 'Get career tips and updates directly to your inbox.' 
                    : 'Recevez des conseils et mises à jour directement dans votre boîte mail.'}
                </p>
              </div>
              <div className="flex gap-2 w-full md:w-auto">
                <input
                  type="email"
                  placeholder={t.footer.newsletterPlaceholder}
                  className="flex-1 md:w-64 px-4 py-3 rounded-xl backdrop-blur-xl bg-white/60 dark:bg-white/10 border border-white/60 dark:border-white/20 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  style={{ fontFamily: lang === 'en' ? 'Inter' : 'Poppins' }}
                />
                <button
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 text-white hover:shadow-lg transition-all whitespace-nowrap"
                  style={{ fontFamily: lang === 'en' ? 'Inter' : 'Poppins' }}
                >
                  {t.footer.subscribe}
                </button>
              </div>
            </div>
          </div>

          {/* Copyright */}
          <div className="text-center text-gray-600 dark:text-gray-400 border-t border-white/40 dark:border-white/10 pt-8" style={{ fontFamily: lang === 'en' ? 'Inter' : 'Poppins' }}>
            {t.footer.copyright}
          </div>
        </div>
      </footer>

      {/* Auth Dialogs */}
      <SignInDialog
        open={signInOpen}
        onOpenChange={setSignInOpen}
        onSwitchToSignUp={() => {
          setSignInOpen(false);
          setSignUpOpen(true);
        }}
        lang={lang}
        onSuccess={onGetStarted}
      />
      <SignUpDialog
        open={signUpOpen}
        onOpenChange={setSignUpOpen}
        onSwitchToSignIn={() => {
          setSignUpOpen(false);
          setSignInOpen(true);
        }}
        lang={lang}
        onSuccess={onGetStarted}
      />
    </div>
  );
}
