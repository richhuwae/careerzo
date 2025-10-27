import React, { useState } from 'react';
import { X, Mail, Lock, User, Eye, EyeOff } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';

interface AuthDialogsProps {
  lang: 'en' | 'fr';
  onSuccess: () => void;
}

export function SignInDialog({ 
  open, 
  onOpenChange, 
  onSwitchToSignUp, 
  lang,
  onSuccess 
}: { 
  open: boolean; 
  onOpenChange: (open: boolean) => void; 
  onSwitchToSignUp: () => void;
  lang: 'en' | 'fr';
  onSuccess: () => void;
}) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const content = {
    en: {
      title: 'Welcome Back',
      subtitle: 'Sign in to your CareerZo account',
      email: 'Email',
      emailPlaceholder: 'you@example.com',
      password: 'Password',
      passwordPlaceholder: 'Enter your password',
      forgotPassword: 'Forgot password?',
      signInButton: 'Sign In',
      noAccount: "Don't have an account?",
      signUp: 'Sign Up',
      or: 'or continue with',
      google: 'Google',
      success: 'Successfully signed in!'
    },
    fr: {
      title: 'Bon retour',
      subtitle: 'Connectez-vous à votre compte CareerZo',
      email: 'Email',
      emailPlaceholder: 'vous@exemple.com',
      password: 'Mot de passe',
      passwordPlaceholder: 'Entrez votre mot de passe',
      forgotPassword: 'Mot de passe oublié?',
      signInButton: 'Se connecter',
      noAccount: "Vous n'avez pas de compte?",
      signUp: "S'inscrire",
      or: 'ou continuer avec',
      google: 'Google',
      success: 'Connexion réussie!'
    }
  };

  const t = content[lang];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate authentication
    setTimeout(() => {
      setIsLoading(false);
      onOpenChange(false);
      onSuccess();
    }, 1000);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md backdrop-blur-xl bg-white/95 dark:bg-gray-900/95 border border-white/60 dark:border-white/20">
        <DialogHeader>
          <DialogTitle className="text-2xl text-center" style={{ fontFamily: 'DM Sans, Inter, sans-serif' }}>
            {t.title}
          </DialogTitle>
          <DialogDescription className="text-center text-gray-600 dark:text-gray-400" style={{ fontFamily: 'Inter, sans-serif' }}>
            {t.subtitle}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          {/* Email */}
          <div className="space-y-2">
            <Label htmlFor="email" style={{ fontFamily: 'Inter, sans-serif' }}>
              {t.email}
            </Label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                id="email"
                type="email"
                placeholder={t.emailPlaceholder}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="pl-10"
                required
                style={{ fontFamily: 'Inter, sans-serif' }}
              />
            </div>
          </div>

          {/* Password */}
          <div className="space-y-2">
            <Label htmlFor="password" style={{ fontFamily: 'Inter, sans-serif' }}>
              {t.password}
            </Label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                id="password"
                type={showPassword ? 'text' : 'password'}
                placeholder={t.passwordPlaceholder}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="pl-10 pr-10"
                required
                style={{ fontFamily: 'Inter, sans-serif' }}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Forgot Password */}
          <div className="text-right">
            <button
              type="button"
              className="text-sm text-purple-600 dark:text-purple-400 hover:underline"
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              {t.forgotPassword}
            </button>
          </div>

          {/* Sign In Button */}
          <Button
            type="submit"
            disabled={isLoading}
            className="w-full bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 hover:shadow-lg"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            {isLoading ? (lang === 'en' ? 'Signing in...' : 'Connexion...') : t.signInButton}
          </Button>

          {/* Divider */}
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-gray-300 dark:border-gray-700" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-white dark:bg-gray-900 px-2 text-gray-500" style={{ fontFamily: 'Inter, sans-serif' }}>
                {t.or}
              </span>
            </div>
          </div>

          {/* Google Sign In */}
          <Button
            type="button"
            variant="outline"
            className="w-full"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
              <path
                fill="currentColor"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="currentColor"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="currentColor"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              />
              <path
                fill="currentColor"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              />
            </svg>
            {t.google}
          </Button>
        </form>

        {/* Sign Up Link */}
        <div className="text-center mt-4">
          <p className="text-sm text-gray-600 dark:text-gray-400" style={{ fontFamily: 'Inter, sans-serif' }}>
            {t.noAccount}{' '}
            <button
              onClick={onSwitchToSignUp}
              className="text-purple-600 dark:text-purple-400 hover:underline"
            >
              {t.signUp}
            </button>
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export function SignUpDialog({ 
  open, 
  onOpenChange, 
  onSwitchToSignIn, 
  lang,
  onSuccess 
}: { 
  open: boolean; 
  onOpenChange: (open: boolean) => void; 
  onSwitchToSignIn: () => void;
  lang: 'en' | 'fr';
  onSuccess: () => void;
}) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const content = {
    en: {
      title: 'Create Your Account',
      subtitle: 'Start your career journey with CareerZo',
      name: 'Full Name',
      namePlaceholder: 'John Doe',
      email: 'Email',
      emailPlaceholder: 'you@example.com',
      password: 'Password',
      passwordPlaceholder: 'Create a strong password',
      passwordHint: 'At least 8 characters',
      signUpButton: 'Create Account',
      haveAccount: 'Already have an account?',
      signIn: 'Sign In',
      or: 'or continue with',
      google: 'Google',
      terms: 'By signing up, you agree to our',
      termsLink: 'Terms of Service',
      and: 'and',
      privacyLink: 'Privacy Policy',
      success: 'Account created successfully!'
    },
    fr: {
      title: 'Créez votre compte',
      subtitle: 'Commencez votre parcours professionnel avec CareerZo',
      name: 'Nom complet',
      namePlaceholder: 'Jean Dupont',
      email: 'Email',
      emailPlaceholder: 'vous@exemple.com',
      password: 'Mot de passe',
      passwordPlaceholder: 'Créez un mot de passe fort',
      passwordHint: 'Au moins 8 caractères',
      signUpButton: 'Créer un compte',
      haveAccount: 'Vous avez déjà un compte?',
      signIn: 'Se connecter',
      or: 'ou continuer avec',
      google: 'Google',
      terms: "En vous inscrivant, vous acceptez nos",
      termsLink: "Conditions d'utilisation",
      and: 'et notre',
      privacyLink: 'Politique de confidentialité',
      success: 'Compte créé avec succès!'
    }
  };

  const t = content[lang];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate account creation
    setTimeout(() => {
      setIsLoading(false);
      onOpenChange(false);
      onSuccess();
    }, 1000);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md backdrop-blur-xl bg-white/95 dark:bg-gray-900/95 border border-white/60 dark:border-white/20">
        <DialogHeader>
          <DialogTitle className="text-2xl text-center" style={{ fontFamily: 'DM Sans, Inter, sans-serif' }}>
            {t.title}
          </DialogTitle>
          <DialogDescription className="text-center text-gray-600 dark:text-gray-400" style={{ fontFamily: 'Inter, sans-serif' }}>
            {t.subtitle}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          {/* Name */}
          <div className="space-y-2">
            <Label htmlFor="name" style={{ fontFamily: 'Inter, sans-serif' }}>
              {t.name}
            </Label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                id="name"
                type="text"
                placeholder={t.namePlaceholder}
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="pl-10"
                required
                style={{ fontFamily: 'Inter, sans-serif' }}
              />
            </div>
          </div>

          {/* Email */}
          <div className="space-y-2">
            <Label htmlFor="signup-email" style={{ fontFamily: 'Inter, sans-serif' }}>
              {t.email}
            </Label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                id="signup-email"
                type="email"
                placeholder={t.emailPlaceholder}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="pl-10"
                required
                style={{ fontFamily: 'Inter, sans-serif' }}
              />
            </div>
          </div>

          {/* Password */}
          <div className="space-y-2">
            <Label htmlFor="signup-password" style={{ fontFamily: 'Inter, sans-serif' }}>
              {t.password}
            </Label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                id="signup-password"
                type={showPassword ? 'text' : 'password'}
                placeholder={t.passwordPlaceholder}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="pl-10 pr-10"
                required
                minLength={8}
                style={{ fontFamily: 'Inter, sans-serif' }}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
            <p className="text-xs text-gray-500" style={{ fontFamily: 'Inter, sans-serif' }}>
              {t.passwordHint}
            </p>
          </div>

          {/* Sign Up Button */}
          <Button
            type="submit"
            disabled={isLoading}
            className="w-full bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 hover:shadow-lg"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            {isLoading ? (lang === 'en' ? 'Creating account...' : 'Création du compte...') : t.signUpButton}
          </Button>

          {/* Divider */}
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-gray-300 dark:border-gray-700" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-white dark:bg-gray-900 px-2 text-gray-500" style={{ fontFamily: 'Inter, sans-serif' }}>
                {t.or}
              </span>
            </div>
          </div>

          {/* Google Sign Up */}
          <Button
            type="button"
            variant="outline"
            className="w-full"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
              <path
                fill="currentColor"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="currentColor"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="currentColor"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              />
              <path
                fill="currentColor"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              />
            </svg>
            {t.google}
          </Button>

          {/* Terms */}
          <p className="text-xs text-center text-gray-500" style={{ fontFamily: 'Inter, sans-serif' }}>
            {t.terms}{' '}
            <a href="#" className="text-purple-600 dark:text-purple-400 hover:underline">
              {t.termsLink}
            </a>{' '}
            {t.and}{' '}
            <a href="#" className="text-purple-600 dark:text-purple-400 hover:underline">
              {t.privacyLink}
            </a>
          </p>
        </form>

        {/* Sign In Link */}
        <div className="text-center mt-4">
          <p className="text-sm text-gray-600 dark:text-gray-400" style={{ fontFamily: 'Inter, sans-serif' }}>
            {t.haveAccount}{' '}
            <button
              onClick={onSwitchToSignIn}
              className="text-purple-600 dark:text-purple-400 hover:underline"
            >
              {t.signIn}
            </button>
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
