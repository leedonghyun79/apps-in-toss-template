import { useNavigate } from 'react-router-dom';
import { Button, Spacing } from '@toss/tds-mobile';
import { Settings as SettingsIcon } from 'lucide-react';

/**
 * 홈 페이지
 * - 앱의 메인 화면
 */
export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white dark:from-gray-900 dark:to-gray-800">
      {/* 헤더 */}
      <header className="bg-white dark:bg-gray-800 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            내 토스 앱
          </h1>
          <button
            onClick={() => navigate('/settings')}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            aria-label="설정"
          >
            <SettingsIcon className="w-6 h-6 text-gray-600 dark:text-gray-300" />
          </button>
        </div>
      </header>

      {/* 메인 컨텐츠 */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center">
          <div className="mb-8">
            <div className="inline-flex items-center justify-center w-24 h-24 bg-blue-100 dark:bg-blue-900 rounded-full mb-4">
              <span className="text-5xl">🚀</span>
            </div>
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              앱이 준비되었습니다!
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              이 템플릿을 기반으로 멋진 앱을 만들어보세요.
              <br />
              필요한 기능을 추가하고 디자인을 커스터마이징하세요.
            </p>
          </div>

          <Spacing size={32} />

          {/* 기능 카드 */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            <FeatureCard
              emoji="🎨"
              title="Toss Design System"
              description="토스의 디자인 시스템을 활용한 일관된 UI"
            />
            <FeatureCard
              emoji="⚡"
              title="빠른 개발"
              description="Vite 기반의 빠른 개발 환경"
            />
            <FeatureCard
              emoji="📱"
              title="모바일 최적화"
              description="앱인토스 플랫폼에 최적화된 구조"
            />
          </div>
        </div>
      </main>
    </div>
  );
}

/**
 * 기능 카드 컴포넌트
 */
interface FeatureCardProps {
  emoji: string;
  title: string;
  description: string;
}

function FeatureCard({ emoji, title, description }: FeatureCardProps) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
      <div className="text-4xl mb-4">{emoji}</div>
      <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
        {title}
      </h3>
      <p className="text-gray-600 dark:text-gray-400">
        {description}
      </p>
    </div>
  );
}
