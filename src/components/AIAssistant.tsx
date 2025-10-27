import React, { useState } from 'react';
import { Send, Upload, FileText, Sparkles, User, Bot, Download, Search } from 'lucide-react';
import { Textarea } from './ui/textarea';

interface AIAssistantProps {
  lang: 'en' | 'fr';
}

export default function AIAssistant({ lang }: AIAssistantProps) {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: lang === 'en' 
        ? 'Hello! I\'m your AI career assistant. I can help you with CV optimization, cover letter generation, interview preparation, and career advice. How can I help you today?'
        : 'Bonjour! Je suis votre assistant de carrière IA. Je peux vous aider avec l\'optimisation de CV, la génération de lettres de motivation, la préparation d\'entretiens et des conseils de carrière. Comment puis-je vous aider aujourd\'hui?'
    }
  ]);
  const [input, setInput] = useState('');
  const [uploadedFile, setUploadedFile] = useState<string | null>(null);
  const [messageSearchTerm, setMessageSearchTerm] = useState('');

  const content = {
    en: {
      title: 'AI Assistant',
      subtitle: 'Your personal career advisor powered by AI',
      uploadCV: 'Upload CV',
      generateCoverLetter: 'Generate Cover Letter',
      optimizeCV: 'Optimize CV',
      interviewPrep: 'Interview Prep',
      placeholder: 'Type your message here...',
      cvUploadSection: 'CV Upload & Analysis',
      coverLetterSection: 'Cover Letter Generator',
      uploadPrompt: 'Upload your CV (PDF, DOCX)',
      jobDescription: 'Job Description',
      jobDescPlaceholder: 'Paste the job description here...',
      generate: 'Generate Cover Letter',
      preview: 'Cover Letter Preview',
      download: 'Download',
      searchMessages: 'Search messages...',
      sampleCoverLetter: `Dear Hiring Manager,

I am writing to express my strong interest in the Senior Full Stack Developer position at TechCorp Inc. With over 5 years of experience in developing scalable web applications and a proven track record of delivering high-quality solutions, I am confident in my ability to contribute to your team.

My expertise in React, TypeScript, and Node.js aligns perfectly with your requirements. In my current role, I have successfully led the development of multiple enterprise applications, improving performance by 40% and reducing load times by 60%.

I am particularly excited about the opportunity to work on cutting-edge technologies and contribute to TechCorp's innovative projects. My passion for continuous learning and problem-solving makes me an ideal candidate for this position.

I would welcome the opportunity to discuss how my skills and experience can benefit your team.

Best regards,
Alex Johnson`
    },
    fr: {
      title: 'Assistant IA',
      subtitle: 'Votre conseiller de carrière personnel alimenté par IA',
      uploadCV: 'Télécharger CV',
      generateCoverLetter: 'Générer lettre de motivation',
      optimizeCV: 'Optimiser CV',
      interviewPrep: 'Préparation entretien',
      placeholder: 'Tapez votre message ici...',
      cvUploadSection: 'Téléchargement et analyse de CV',
      coverLetterSection: 'Générateur de lettre de motivation',
      uploadPrompt: 'Téléchargez votre CV (PDF, DOCX)',
      jobDescription: 'Description du poste',
      jobDescPlaceholder: 'Collez la description du poste ici...',
      generate: 'Générer lettre de motivation',
      preview: 'Aperçu de la lettre de motivation',
      download: 'Télécharger',
      searchMessages: 'Rechercher des messages...',
      sampleCoverLetter: `Cher responsable du recrutement,

Je vous écris pour exprimer mon vif intérêt pour le poste de Développeur Full Stack Senior chez TechCorp Inc. Avec plus de 5 ans d'expérience dans le développement d'applications web évolutives et une solide expérience dans la fourniture de solutions de haute qualité, je suis convaincu de ma capacité à contribuer à votre équipe.

Mon expertise en React, TypeScript et Node.js correspond parfaitement à vos exigences. Dans mon poste actuel, j'ai dirigé avec succès le développement de plusieurs applications d'entreprise, améliorant les performances de 40% et réduisant les temps de chargement de 60%.

Je suis particulièrement enthousiaste à l'idée de travailler sur des technologies de pointe et de contribuer aux projets innovants de TechCorp. Ma passion pour l'apprentissage continu et la résolution de problèmes fait de moi un candidat idéal pour ce poste.

Je serais ravi de discuter de la façon dont mes compétences et mon expérience peuvent bénéficier à votre équipe.

Cordialement,
Alex Johnson`
    }
  };

  const t = content[lang];

  // Filter messages based on search term
  const filteredMessages = messages.filter(message => {
    if (!messageSearchTerm) return true;
    return message.content.toLowerCase().includes(messageSearchTerm.toLowerCase());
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

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Chat Interface */}
          <div className="lg:col-span-2">
            <div className="rounded-2xl backdrop-blur-xl bg-white/40 dark:bg-white/5 border border-white/40 dark:border-white/10 overflow-hidden">
              {/* Quick Actions */}
              <div className="p-4 border-b border-white/30 dark:border-white/10">
                <div className="flex flex-wrap gap-2">
                  {[
                    { icon: Upload, label: t.uploadCV },
                    { icon: FileText, label: t.generateCoverLetter },
                    { icon: Sparkles, label: t.optimizeCV },
                    { icon: User, label: t.interviewPrep }
                  ].map((action, index) => (
                    <button
                      key={index}
                      className="px-4 py-2 rounded-lg backdrop-blur-xl bg-white/30 dark:bg-white/5 border border-white/30 dark:border-white/10 text-gray-700 dark:text-gray-300 hover:bg-white/40 dark:hover:bg-white/10 transition-all flex items-center gap-2"
                      style={{ fontFamily: lang === 'en' ? 'Inter' : 'Poppins' }}
                    >
                      <action.icon className="w-4 h-4" />
                      {action.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Search Bar for Messages */}
              <div className="p-4 border-b border-white/30 dark:border-white/10">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 dark:text-gray-400" />
                  <input
                    type="text"
                    placeholder={t.searchMessages}
                    value={messageSearchTerm}
                    onChange={(e) => setMessageSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 rounded-lg backdrop-blur-xl bg-white/50 dark:bg-white/10 border border-white/30 dark:border-white/10 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                    style={{ fontFamily: lang === 'en' ? 'Inter' : 'Poppins' }}
                  />
                </div>
              </div>

              {/* Messages */}
              <div className="h-96 overflow-y-auto p-6 space-y-4">
                {filteredMessages.length === 0 ? (
                  <div className="text-center py-8 text-gray-600 dark:text-gray-400" style={{ fontFamily: lang === 'en' ? 'Inter' : 'Poppins' }}>
                    {lang === 'en' ? 'No messages found.' : 'Aucun message trouvé.'}
                  </div>
                ) : (
                  filteredMessages.map((message, index) => (
                    <div
                      key={index}
                      className={`flex gap-3 ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      {message.role === 'assistant' && (
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center flex-shrink-0">
                          <Bot className="w-5 h-5 text-white" />
                        </div>
                      )}
                      <div
                        className={`max-w-md p-4 rounded-xl ${
                          message.role === 'user'
                            ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white'
                            : 'backdrop-blur-xl bg-white/50 dark:bg-white/10 text-gray-900 dark:text-white'
                        }`}
                        style={{ fontFamily: lang === 'en' ? 'Inter' : 'Poppins' }}
                      >
                        {message.content}
                      </div>
                      {message.role === 'user' && (
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center flex-shrink-0">
                          <User className="w-5 h-5 text-white" />
                        </div>
                      )}
                    </div>
                  ))
                )}
              </div>

              {/* Input */}
              <div className="p-4 border-t border-white/30 dark:border-white/10">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder={t.placeholder}
                    className="flex-1 px-4 py-3 rounded-xl backdrop-blur-xl bg-white/50 dark:bg-white/10 border border-white/30 dark:border-white/10 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                    style={{ fontFamily: lang === 'en' ? 'Inter' : 'Poppins' }}
                  />
                  <button className="px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:from-purple-700 hover:to-pink-700 transition-all">
                    <Send className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* CV Upload & Cover Letter Generator */}
          <div className="space-y-6">
            {/* CV Upload */}
            <div className="p-6 rounded-2xl backdrop-blur-xl bg-white/40 dark:bg-white/5 border border-white/40 dark:border-white/10">
              <h3 className="mb-4 text-gray-900 dark:text-white flex items-center gap-2" style={{ fontFamily: lang === 'en' ? 'Inter' : 'Poppins' }}>
                <Upload className="w-5 h-5" />
                {t.cvUploadSection}
              </h3>
              <div className="border-2 border-dashed border-white/30 dark:border-white/10 rounded-xl p-8 text-center hover:border-purple-500 transition-all cursor-pointer">
                <Upload className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                <p className="text-gray-600 dark:text-gray-400 mb-2" style={{ fontFamily: lang === 'en' ? 'Inter' : 'Poppins' }}>
                  {t.uploadPrompt}
                </p>
                <button className="text-purple-600 dark:text-purple-400 hover:underline" style={{ fontFamily: lang === 'en' ? 'Inter' : 'Poppins' }}>
                  {lang === 'en' ? 'Browse files' : 'Parcourir les fichiers'}
                </button>
              </div>
              {uploadedFile && (
                <div className="mt-4 p-3 rounded-lg bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 flex items-center gap-2">
                  <FileText className="w-4 h-4" />
                  <span>CV uploaded successfully</span>
                </div>
              )}
            </div>

            {/* Cover Letter Generator */}
            <div className="p-6 rounded-2xl backdrop-blur-xl bg-white/40 dark:bg-white/5 border border-white/40 dark:border-white/10">
              <h3 className="mb-4 text-gray-900 dark:text-white flex items-center gap-2" style={{ fontFamily: lang === 'en' ? 'Inter' : 'Poppins' }}>
                <FileText className="w-5 h-5" />
                {t.coverLetterSection}
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="block mb-2 text-gray-700 dark:text-gray-300" style={{ fontFamily: lang === 'en' ? 'Inter' : 'Poppins' }}>
                    {t.jobDescription}
                  </label>
                  <Textarea
                    placeholder={t.jobDescPlaceholder}
                    className="w-full min-h-24 backdrop-blur-xl bg-white/50 dark:bg-white/10 border border-white/30 dark:border-white/10 text-gray-900 dark:text-white"
                    style={{ fontFamily: lang === 'en' ? 'Inter' : 'Poppins' }}
                  />
                </div>
                <button className="w-full px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:from-purple-700 hover:to-pink-700 transition-all flex items-center justify-center gap-2">
                  <Sparkles className="w-5 h-5" />
                  {t.generate}
                </button>
              </div>
            </div>

            {/* Cover Letter Preview */}
            <div className="p-6 rounded-2xl backdrop-blur-xl bg-white/40 dark:bg-white/5 border border-white/40 dark:border-white/10">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-gray-900 dark:text-white" style={{ fontFamily: lang === 'en' ? 'Inter' : 'Poppins' }}>
                  {t.preview}
                </h3>
                <button className="p-2 rounded-lg hover:bg-white/30 dark:hover:bg-white/10 transition-all">
                  <Download className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                </button>
              </div>
              <div className="p-4 rounded-xl bg-white/50 dark:bg-white/10 text-gray-700 dark:text-gray-300 whitespace-pre-line max-h-64 overflow-y-auto" style={{ fontFamily: lang === 'en' ? 'Inter' : 'Poppins' }}>
                {t.sampleCoverLetter}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
