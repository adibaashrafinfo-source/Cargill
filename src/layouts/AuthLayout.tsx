import { Outlet } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export const AuthLayout = ({ children }: { children?: React.ReactNode }) => {
  const { t, i18n } = useTranslation();

  return (
    <div className="min-h-screen bg-gradient-to-br from-cargill-black via-gray-900 to-cargill-green">
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          {/* Logo */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-cargill-gold to-yellow-600 mb-4">
              <svg className="w-12 h-12 text-cargill-black" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
              </svg>
            </div>
            <h1 className="text-3xl font-bold text-white">Cargill ERP</h1>
            <p className="text-cargill-gold mt-1 text-sm">{t('common.animalFeedManagement')}</p>
          </div>

          {/* Language toggle */}
          <div className="flex justify-end mb-6">
            <select
              value={i18n.language}
              onChange={(e) => i18n.changeLanguage(e.target.value)}
              className="bg-gray-800/50 border border-gray-700 text-white px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-cargill-gold"
            >
              <option value="en">English</option>
              <option value="bn">বাংলা</option>
            </select>
          </div>

          <div className="bg-gray-900/80 backdrop-blur-sm rounded-2xl border border-gray-700 p-8">
            {children || <Outlet />}
          </div>

          {/* Footer */}
          <div className="text-center mt-6 text-gray-500 text-sm">
            <p>© 2024 Cargill Animal Feed. {t('common.allRightsReserved')}</p>
            <p className="mt-1">{t('common.version')} 1.0.0</p>
          </div>
        </div>
      </div>
    </div>
  );
};