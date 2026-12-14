import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../store';
import { setCredentials, setUser, setPermissions, login as loginAction } from '../../store/slices/authSlice';
import { mockApi } from '../../services/mockApi';
import { Eye, EyeOff, Loader2, AlertCircle, CheckCircle } from 'lucide-react';
import { Navigate, useNavigate } from 'react-router-dom';

const loginSchema = z.object({
  email: z.string().min(1, 'validation.required').email('validation.invalidEmail'),
  password: z.string().min(1, 'validation.required').min(6, 'validation.passwordMin'),
  rememberMe: z.boolean().optional(),
});

type LoginForm = z.infer<typeof loginSchema>;

export const LoginPage = () => {
  const { t, i18n } = useTranslation();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isAuthenticated, loading } = useSelector((state: RootState) => state.auth);

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
  } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
      rememberMe: false,
    },
  });

  const rememberMe = watch('rememberMe');

  // Redirect if already authenticated
  if (isAuthenticated && !loading) {
    return <Navigate to="/dashboard" replace />;
  }

  const onSubmit = async (data: LoginForm) => {
    setIsSubmitting(true);
    setError(null);
    setSuccess(null);

    try {
      const result = await mockApi.login(data.email, data.password, data.rememberMe || false);

      dispatch(setCredentials({
        accessToken: result.accessToken,
        refreshToken: result.refreshToken,
      }));
      dispatch(setUser(result.user));
      dispatch(setPermissions(result.permissions));

      setSuccess(t('auth.loginSuccess'));
      setTimeout(() => {
        navigate('/dashboard', { replace: true });
      }, 1000);
    } catch (err: any) {
      setError(err.message || t('auth.loginFailed'));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleForgotPassword = () => {
    navigate('/forgot-password');
  };

  const demoAccounts = [
    { role: 'Super Admin', email: 'superadmin@cargill.com', password: 'admin123' },
    { role: 'Admin', email: 'admin@cargill.com', password: 'admin123' },
    { role: 'Management', email: 'management@cargill.com', password: 'admin123' },
    { role: 'Accounts Manager', email: 'accounts@cargill.com', password: 'admin123' },
    { role: 'Store Manager', email: 'store@cargill.com', password: 'admin123' },
    { role: 'Sales Manager', email: 'sales@cargill.com', password: 'admin123' },
    { role: 'Regional Manager', email: 'regional@cargill.com', password: 'admin123' },
    { role: 'Marketing Officer', email: 'marketing@cargill.com', password: 'admin123' },
    { role: 'POS Operator', email: 'pos@cargill.com', password: 'admin123' },
  ];

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" noValidate>
      {/* Error/Success messages */}
      {error && (
        <div className="flex items-center space-x-2 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm animate-slide-down">
          <AlertCircle className="w-5 h-5 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {success && (
        <div className="flex items-center space-x-2 p-3 bg-green-50 border border-green-200 rounded-lg text-green-700 text-sm animate-slide-down">
          <CheckCircle className="w-5 h-5 flex-shrink-0" />
          <span>{success}</span>
        </div>
      )}

      {/* Email */}
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-1.5">
          {t('auth.email')}
        </label>
        <div className="relative">
          <input
            {...register('email')}
            id="email"
            type="email"
            autoComplete="email"
            placeholder={t('auth.emailPlaceholder')}
            className={`w-full px-4 py-3 bg-gray-800 border rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cargill-green transition-colors ${
              errors.email ? 'border-red-500' : 'border-gray-700'
            }`}
            disabled={isSubmitting}
          />
          {errors.email && (
            <div className="absolute right-3 top-1/2 -translate-y-1/2 text-red-400">
              <AlertCircle className="w-4 h-4" />
            </div>
          )}
        </div>
        {errors.email && (
          <p className="mt-1.5 text-sm text-red-400">{t(errors.email.message as string)}</p>
        )}
      </div>

      {/* Password */}
      <div>
        <label htmlFor="password" className="block text-sm font-medium text-gray-300 mb-1.5">
          {t('auth.password')}
        </label>
        <div className="relative">
          <input
            {...register('password')}
            id="password"
            type={showPassword ? 'text' : 'password'}
            autoComplete="current-password"
            placeholder={t('auth.passwordPlaceholder')}
            className={`w-full px-4 py-3 bg-gray-800 border rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cargill-green transition-colors pr-12 ${
              errors.password ? 'border-red-500' : 'border-gray-700'
            }`}
            disabled={isSubmitting}
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
            aria-label={showPassword ? t('auth.hidePassword') : t('auth.showPassword')}
          >
            {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
          </button>
          {errors.password && (
            <div className="absolute right-10 top-1/2 -translate-y-1/2 text-red-400">
              <AlertCircle className="w-4 h-4" />
            </div>
          )}
        </div>
        {errors.password && (
          <p className="mt-1.5 text-sm text-red-400">{t(errors.password.message as string)}</p>
        )}
      </div>

      {/* Remember me & Forgot password */}
      <div className="flex items-center justify-between">
        <label className="flex items-center space-x-2 cursor-pointer">
          <input
            {...register('rememberMe')}
            type="checkbox"
            className="w-4 h-4 text-cargill-green border-gray-700 rounded focus:ring-cargill-green focus:ring-2 bg-gray-800"
          />
          <span className="text-sm text-gray-300">{t('auth.rememberMe')}</span>
        </label>
        <button
          type="button"
          onClick={handleForgotPassword}
          className="text-sm text-cargill-gold hover:text-yellow-300 transition-colors"
        >
          {t('auth.forgotPassword')}
        </button>
      </div>

      {/* Submit button */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full py-3 bg-gradient-to-r from-cargill-green to-cargill-green-dark text-white font-semibold rounded-lg hover:from-cargill-green-dark hover:to-cargill-green focus:outline-none focus:ring-2 focus:ring-cargill-green focus:ring-offset-2 focus:ring-offset-gray-900 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center space-x-2"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            <span>{t('auth.signingIn')}</span>
          </>
        ) : (
          <span>{t('auth.signIn')}</span>
        )}
      </button>

      {/* Demo accounts */}
      <div className="border-t border-gray-800 pt-6">
        <p className="text-center text-sm text-gray-500 mb-4">{t('auth.demoAccounts')}</p>
        <div className="grid grid-cols-3 gap-2 max-h-48 overflow-y-auto">
          {demoAccounts.map((account, index) => (
            <button
              key={index}
              type="button"
              onClick={() => {
                setValue('email', account.email);
                setValue('password', account.password);
              }}
              className="p-2 bg-gray-800/50 border border-gray-700 rounded-lg text-left hover:border-cargill-green hover:bg-gray-800 transition-colors text-xs"
            >
              <p className="font-medium text-cargill-gold truncate">{account.role}</p>
              <p className="text-gray-500 truncate">{account.email}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Language toggle */}
      <div className="flex justify-center space-x-2 pt-4 border-t border-gray-800">
        <button
          type="button"
          onClick={() => i18n.changeLanguage('en')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            i18n.language === 'en'
              ? 'bg-cargill-green text-white'
              : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
          }`}
        >
          English
        </button>
        <button
          type="button"
          onClick={() => i18n.changeLanguage('bn')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            i18n.language === 'bn'
              ? 'bg-cargill-green text-white'
              : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
          }`}
        >
          বাংলা
        </button>
      </div>
    </form>
  );
};