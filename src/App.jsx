import { useState } from 'react'
import {
  Upload,
  Home,
  BarChart3,
  Target,
  User,
  AlertCircle,
  CheckCircle,
  ChevronRight,
  Award,
} from 'lucide-react'
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'

const MOCK_DATA = {
  total: 1234000,
  transactions: 45,
  avgDaily: 41133,
  categories: [
    { name: '식비', value: 450000, color: '#3b82f6', percent: 36.5 },
    { name: '교통', value: 180000, color: '#10b981', percent: 14.6 },
    { name: '쇼핑', value: 320000, color: '#f59e0b', percent: 25.9 },
    { name: '고정비', value: 234000, color: '#8b5cf6', percent: 19.0 },
    { name: '기타', value: 50000, color: '#6b7280', percent: 4.0 },
  ],
  topItems: [
    { item: '배달 음식', amount: 280000, category: '식비' },
    { item: '온라인 쇼핑', amount: 195000, category: '쇼핑' },
    { item: '카페', amount: 145000, category: '식비' },
  ],
  insights: [
    {
      type: 'warning',
      title: '배달비 과다',
      message: '이달 배달비가 전체 지출의 25%예요',
      suggestion: '주 2회로 줄이면 월 10만원 절약',
    },
    {
      type: 'success',
      title: '교통비 적정',
      message: '교통비는 평균 범위 내에 있어요',
      suggestion: '현재 패턴 유지하세요',
    },
  ],
  challenges: [
    { title: '배달비 줄이기', goal: '주 2회로 제한', reward: '월 10만원 절약', progress: 60 },
    { title: '커피값 절약', goal: '텀블러 사용', reward: '월 5만원 절약', progress: 30 },
  ],
}

const formatCurrency = (amount) => `${new Intl.NumberFormat('ko-KR').format(amount)}원`

const BottomNav = ({ activeTab, onChangeTab }) => (
  <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-2 py-3 max-w-md mx-auto">
    <div className="flex justify-around items-center">
      <NavItem
        label="홈"
        icon={<Home className="w-6 h-6" />}
        active={activeTab === 'home'}
        onClick={() => onChangeTab('home')}
      />
      <NavItem
        label="분석"
        icon={<BarChart3 className="w-6 h-6" />}
        active={activeTab === 'stats'}
        onClick={() => onChangeTab('stats')}
      />
      <NavItem
        label="챌린지"
        icon={<Target className="w-6 h-6" />}
        active={activeTab === 'challenge'}
        onClick={() => onChangeTab('challenge')}
      />
      <NavItem
        label="MY"
        icon={<User className="w-6 h-6" />}
        active={activeTab === 'profile'}
        onClick={() => onChangeTab('profile')}
      />
    </div>
  </div>
)

const NavItem = ({ label, icon, active, onClick }) => (
  <button
    onClick={onClick}
    className={`flex flex-col items-center gap-1 px-4 py-2 rounded-lg transition-colors ${
      active ? 'text-blue-600' : 'text-gray-400'
    }`}
  >
    {icon}
    <span className="text-xs font-medium">{label}</span>
  </button>
)

const UploadScreen = ({ analyzing, onUpload }) => (
  <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6 max-w-md mx-auto">
    <div className="w-full">
      <div className="text-center mb-8">
        <div className="w-20 h-20 bg-blue-600 rounded-3xl flex items-center justify-center mx-auto mb-6">
          <BarChart3 className="w-10 h-10 text-white" />
        </div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">AI 가계부</h1>
        <p className="text-gray-600">지출을 분석하고 절약 팁을 받아보세요</p>
      </div>

      <div className="bg-white rounded-3xl shadow-lg p-8 text-center border border-gray-100">
        {analyzing ? (
          <div className="space-y-4 py-8">
            <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-200 border-t-blue-600 mx-auto"></div>
            <p className="text-xl font-semibold text-gray-900">분석 중...</p>
            <p className="text-sm text-gray-500">AI가 지출 패턴을 분석하고 있어요</p>
          </div>
        ) : (
          <>
            <Upload className="w-16 h-16 text-blue-600 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-900 mb-2">지출 내역 업로드</h3>
            <p className="text-gray-500 text-sm mb-6">CSV 또는 Excel 파일을 선택해주세요</p>

            <label className="block">
              <input type="file" className="hidden" accept=".csv,.xlsx,.xls" onChange={onUpload} />
              <span className="block w-full bg-blue-600 text-white py-4 rounded-2xl font-semibold text-lg hover:bg-blue-700 transition-colors cursor-pointer">
                파일 선택하기
              </span>
            </label>

            <div className="mt-6 pt-6 border-t border-gray-100">
              <p className="text-xs text-gray-500 mb-2">필수: 날짜, 금액, 메모</p>
              <button className="text-blue-600 text-sm font-medium">샘플 다운로드</button>
            </div>
          </>
        )}
      </div>
    </div>
  </div>
)

const HomeTab = () => (
  <div className="space-y-4">
    <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-3xl p-6 text-white shadow-lg">
      <p className="text-blue-100 text-sm mb-1">9월 총 지출</p>
      <h2 className="text-4xl font-bold mb-4">{formatCurrency(MOCK_DATA.total)}</h2>
      <div className="flex gap-3">
        <div className="bg-white bg-opacity-20 rounded-xl px-4 py-2 flex-1">
          <p className="text-blue-100 text-xs mb-0.5">거래 건수</p>
          <p className="font-semibold text-lg">{MOCK_DATA.transactions}건</p>
        </div>
        <div className="bg-white bg-opacity-20 rounded-xl px-4 py-2 flex-1">
          <p className="text-blue-100 text-xs mb-0.5">일평균</p>
          <p className="font-semibold text-lg">{formatCurrency(MOCK_DATA.avgDaily)}</p>
        </div>
      </div>
    </div>

    <div className="bg-white rounded-3xl p-6 shadow-sm">
      <h3 className="text-lg font-bold text-gray-900 mb-4">카테고리별 지출</h3>
      <ResponsiveContainer width="100%" height={200}>
        <PieChart>
          <Pie data={MOCK_DATA.categories} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={3} dataKey="value">
            {MOCK_DATA.categories.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip formatter={(value) => formatCurrency(value)} />
        </PieChart>
      </ResponsiveContainer>
      <div className="space-y-2 mt-4">
        {MOCK_DATA.categories.slice(0, 3).map((cat, idx) => (
          <div key={idx} className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: cat.color }}></div>
              <span className="text-sm text-gray-700">{cat.name}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold text-gray-900">{formatCurrency(cat.value)}</span>
              <span className="text-xs text-gray-500">{cat.percent}%</span>
            </div>
          </div>
        ))}
      </div>
    </div>

    <div className="bg-white rounded-3xl p-6 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold text-gray-900">AI 인사이트</h3>
        <span className="text-xs bg-blue-100 text-blue-700 px-3 py-1 rounded-full font-medium">NEW</span>
      </div>
      <div className="space-y-3">
        {MOCK_DATA.insights.map((insight, idx) => (
          <div key={idx} className="flex gap-3 p-4 bg-gray-50 rounded-2xl">
            {insight.type === 'warning' ? (
              <AlertCircle className="w-5 h-5 text-orange-500 flex-shrink-0 mt-0.5" />
            ) : (
              <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
            )}
            <div className="flex-1">
              <p className="font-semibold text-gray-900 text-sm mb-1">{insight.title}</p>
              <p className="text-xs text-gray-600 mb-2">{insight.message}</p>
              <p className="text-xs text-blue-600 font-medium">{insight.suggestion}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
)

const StatsTab = () => (
  <div className="space-y-4">
    <div className="bg-white rounded-3xl p-6 shadow-sm">
      <h3 className="text-lg font-bold text-gray-900 mb-4">카테고리 분석</h3>
      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={MOCK_DATA.categories}>
          <XAxis dataKey="name" stroke="#6b7280" fontSize={11} />
          <YAxis stroke="#6b7280" fontSize={11} tickFormatter={(value) => `${value / 1000}k`} />
          <Tooltip formatter={(value) => formatCurrency(value)} />
          <Bar dataKey="value" radius={[8, 8, 0, 0]}>
            {MOCK_DATA.categories.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>

    <div className="bg-white rounded-3xl p-6 shadow-sm">
      <h3 className="text-lg font-bold text-gray-900 mb-4">TOP 3 지출</h3>
      <div className="space-y-3">
        {MOCK_DATA.topItems.map((item, idx) => (
          <div key={idx} className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                <span className="text-blue-600 font-bold text-lg">{idx + 1}</span>
              </div>
              <div>
                <p className="font-semibold text-gray-900 text-sm">{item.item}</p>
                <p className="text-xs text-gray-500">{item.category}</p>
              </div>
            </div>
            <p className="text-base font-bold text-gray-900">{formatCurrency(item.amount)}</p>
          </div>
        ))}
      </div>
    </div>
  </div>
)

const ChallengeTab = () => (
  <div className="space-y-4">
    <div className="bg-gradient-to-br from-purple-600 to-blue-600 rounded-3xl p-6 text-white shadow-lg">
      <Award className="w-12 h-12 mb-3" />
      <h2 className="text-2xl font-bold mb-2">절약 챌린지</h2>
      <p className="text-purple-100 text-sm">작은 습관 변화로 큰 절약을!</p>
    </div>

    <div className="space-y-3">
      {MOCK_DATA.challenges.map((challenge, idx) => (
        <div key={idx} className="bg-white rounded-3xl p-5 shadow-sm">
          <div className="flex items-start justify-between mb-3">
            <div className="flex-1">
              <h4 className="font-bold text-gray-900 mb-1">{challenge.title}</h4>
              <p className="text-sm text-gray-600 mb-2">{challenge.goal}</p>
              <p className="text-sm text-green-600 font-semibold">💰 {challenge.reward}</p>
            </div>
            <button className="bg-blue-600 text-white px-5 py-2 rounded-xl text-sm font-semibold hover:bg-blue-700 transition-colors whitespace-nowrap">
              시작
            </button>
          </div>
          <div className="mt-4">
            <div className="flex justify-between text-xs text-gray-600 mb-2">
              <span>진행률</span>
              <span>{challenge.progress}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-blue-600 h-2 rounded-full transition-all duration-500"
                style={{ width: `${challenge.progress}%` }}
              ></div>
            </div>
          </div>
        </div>
      ))}
    </div>

    <div className="bg-blue-50 rounded-3xl p-5 border border-blue-100">
      <p className="text-sm text-blue-900 font-medium mb-2">💡 챌린지 완료 시</p>
      <p className="text-xs text-blue-700">배지를 획득하고 다음 달 목표를 자동으로 추천받아요</p>
    </div>
  </div>
)

const ProfileTab = ({ onReset }) => (
  <div className="space-y-4">
    <div className="bg-white rounded-3xl p-6 shadow-sm text-center">
      <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full mx-auto mb-4 flex items-center justify-center text-white text-2xl font-bold">
        A
      </div>
      <h3 className="text-xl font-bold text-gray-900 mb-1">AI 분석러</h3>
      <p className="text-sm text-gray-500">똑똑한 소비를 실천 중</p>
    </div>

    <div className="bg-white rounded-3xl p-5 shadow-sm">
      <h4 className="font-bold text-gray-900 mb-4">메뉴</h4>
      <div className="space-y-1">
        {['내 분석 리포트', '저장된 챌린지', '알림 설정', '데이터 관리'].map((item, idx) => (
          <button
            key={idx}
            className="w-full flex items-center justify-between p-4 hover:bg-gray-50 rounded-xl transition-colors"
          >
            <span className="text-gray-700">{item}</span>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </button>
        ))}
      </div>
    </div>

    <button
      onClick={onReset}
      className="w-full bg-white text-red-600 py-4 rounded-2xl font-semibold shadow-sm border border-red-100 hover:bg-red-50 transition-colors"
    >
      새 분석 시작하기
    </button>
  </div>
)

const App = () => {
  const [analyzing, setAnalyzing] = useState(false)
  const [analyzed, setAnalyzed] = useState(false)
  const [activeTab, setActiveTab] = useState('home')

  const handleFileUpload = (event) => {
    const uploadedFile = event.target.files?.[0]
    if (!uploadedFile) return

    setAnalyzing(true)
    event.target.value = ''
    setTimeout(() => {
      setAnalyzing(false)
      setAnalyzed(true)
    }, 2000)
  }

  const handleReset = () => {
    setAnalyzed(false)
    setAnalyzing(false)
    setActiveTab('home')
  }

  if (!analyzed) {
    return <UploadScreen analyzing={analyzing} onUpload={handleFileUpload} />
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-24 max-w-md mx-auto">
      <div className="bg-white border-b border-gray-200 px-6 py-4 sticky top-0 z-10">
        <h1 className="text-2xl font-bold text-gray-900">
          {activeTab === 'home' && 'AI 가계부'}
          {activeTab === 'stats' && '상세 분석'}
          {activeTab === 'challenge' && '챌린지'}
          {activeTab === 'profile' && 'MY'}
        </h1>
      </div>

      <div className="p-6">
        {activeTab === 'home' && <HomeTab />}
        {activeTab === 'stats' && <StatsTab />}
        {activeTab === 'challenge' && <ChallengeTab />}
        {activeTab === 'profile' && <ProfileTab onReset={handleReset} />}
      </div>

      <BottomNav activeTab={activeTab} onChangeTab={setActiveTab} />
    </div>
  )
}

export default App
