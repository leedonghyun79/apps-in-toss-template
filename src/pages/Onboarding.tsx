import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Button, TextField, Spacing } from '@toss/tds-mobile';

/**
 * 온보딩 페이지
 * - 앱 첫 실행 시 표시되는 페이지
 * - 사용자 정보 입력 및 초기 설정
 */
export default function Onboarding() {
  const { completeOnboarding } = useApp();
  const [name, setName] = useState('');

  const handleComplete = () => {
    if (name.trim()) {
      // 여기에 온보딩 데이터 저장 로직 추가
      completeOnboarding();
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-md">
        {/* 헤더 */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            환영합니다! 👋
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            시작하기 전에 간단한 정보를 입력해주세요
          </p>
        </div>

        {/* 입력 폼 */}
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              이름
            </label>
            <TextField
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="이름을 입력하세요"
              className="w-full"
            />
          </div>

          <Spacing size={32} />

          <Button
            onClick={handleComplete}
            disabled={!name.trim()}
            className="w-full"
            size="large"
          >
            시작하기
          </Button>
        </div>

        {/* 추가 정보 */}
        <div className="mt-8 text-center">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            입력하신 정보는 안전하게 보관됩니다
          </p>
        </div>
      </div>
    </div>
  );
}
