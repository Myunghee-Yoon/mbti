import React, { useState } from 'react';
import { QUESTIONS } from './constants';
import { Grade, Gender, UserProfile, PersonalityType, CareerResult } from './types';
import { generateCareerAdvice } from './services/geminiService';
import { Button } from './components/Button';
import { CheckCircle, Briefcase, BookOpen, Star, User, ChevronRight, Sparkles } from 'lucide-react';

// Simple types for icons
const icons = {
  check: <CheckCircle className="w-5 h-5 text-green-500" />,
  job: <Briefcase className="w-5 h-5 text-indigo-500" />,
  book: <BookOpen className="w-5 h-5 text-pink-500" />,
  star: <Star className="w-5 h-5 text-yellow-500" />,
};

enum AppState {
  WELCOME,
  PROFILE,
  QUIZ,
  LOADING,
  RESULT,
}

export default function App() {
  const [appState, setAppState] = useState<AppState>(AppState.WELCOME);
  const [profile, setProfile] = useState<UserProfile>({ grade: null, gender: null });
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  
  // Scores for MBTI axes
  const [scores, setScores] = useState<Record<PersonalityType, number>>({
    E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0
  });
  
  const [result, setResult] = useState<CareerResult | null>(null);

  // Profile Selection Handler
  const handleProfileSelect = (key: keyof UserProfile, value: any) => {
    setProfile(prev => ({ ...prev, [key]: value }));
  };

  const startQuiz = () => {
    if (profile.grade && profile.gender) {
      setAppState(AppState.QUIZ);
    }
  };

  // Quiz Logic
  const handleAnswer = (type: PersonalityType) => {
    setScores(prev => ({ ...prev, [type]: prev[type] + 1 }));
    
    if (currentQuestionIndex < QUESTIONS.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      finishQuiz();
    }
  };

  const finishQuiz = async () => {
    setAppState(AppState.LOADING);
    
    // Calculate MBTI Code (Tie-breakers: I, N, F, P usually default if equal, but here we favor E, N, F, J simply or just >=)
    // Common convention for tie-breaking can vary, simple >= works for casual tests.
    // Let's use standard hierarchy or simple comparison.
    
    // We update state inside handleAnswer, but React state updates are batched. 
    // To be safe, we need the final state. However, since we call finishQuiz AFTER the last render cycle update in a real app,
    // we might need to be careful. In this simple structure, we can pass the final 'type' to finishQuiz or just wait.
    // Better way: Calculate 'final' scores including the last answer if needed.
    // Actually, handleAnswer calls setScores, then check index.
    // The state 'scores' won't have the *latest* click's value immediately if we call finishQuiz in the same tick.
    // Fix: We should update scores and THEN check for finish.
    
    // However, since handleAnswer updates state and only calls finishQuiz on index max,
    // we rely on the re-render. BUT `handleAnswer` logic above:
    // setScores(...); if (index < max) ... else finishQuiz();
    // This `finishQuiz` will run with OLD `scores`.
    
    // To fix this without major refactor, I will calculate the final score locally in handleAnswer logic?
    // Actually, the cleanest way in React is to use useEffect or pass the final bump.
    // Let's just fix the handleAnswer to pass the incremented score to finish logic if it's the last question.
  };

  // Modified wrapper to handle the last update correctly
  const handleAnswerWrapper = (type: PersonalityType) => {
    const newScores = { ...scores, [type]: scores[type] + 1 };
    setScores(newScores);

    if (currentQuestionIndex < QUESTIONS.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      finalize(newScores);
    }
  };

  const finalize = async (finalScores: Record<PersonalityType, number>) => {
    setAppState(AppState.LOADING);

    const mbtiCode = [
      finalScores.E >= finalScores.I ? 'E' : 'I',
      finalScores.S >= finalScores.N ? 'S' : 'N',
      finalScores.T >= finalScores.F ? 'T' : 'F',
      finalScores.J >= finalScores.P ? 'J' : 'P'
    ].join('');

    try {
      const advice = await generateCareerAdvice(profile, mbtiCode);
      setResult(advice);
      setAppState(AppState.RESULT);
    } catch (error) {
      console.error("Failed to generate result", error);
      setAppState(AppState.WELCOME); // Simple error fallback
    }
  };

  const resetApp = () => {
    setProfile({ grade: null, gender: null });
    setCurrentQuestionIndex(0);
    setScores({ E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 });
    setResult(null);
    setAppState(AppState.WELCOME);
  };

  // --- RENDERERS ---

  const renderWelcome = () => (
    <div className="flex flex-col items-center justify-center min-h-screen p-6 text-center animate-fade-in">
      <div className="bg-white p-8 rounded-3xl shadow-xl max-w-md w-full border border-indigo-50">
        <div className="mb-6 bg-indigo-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto">
          <Sparkles className="w-10 h-10 text-indigo-600 animate-pulse" /> 
        </div>
        <h1 className="text-3xl font-black text-slate-800 mb-2 tracking-tight">청소년 진로 성격 검사</h1>
        <p className="text-indigo-600 font-bold mb-6 text-sm bg-indigo-50 inline-block px-3 py-1 rounded-full">
          MBTI 16가지 유형 완전 분석
        </p>
        <p className="text-slate-500 mb-8 leading-relaxed">
          25문제로 나의 <strong>MBTI 유형</strong>을 정확히 찾고<br/>
          나에게 꼭 맞는 <strong>추천 직업</strong>까지 알아보세요!<br/>
        </p>
        <Button onClick={() => setAppState(AppState.PROFILE)} fullWidth className="text-lg py-4 shadow-xl shadow-indigo-200/50">
          검사 시작하기
        </Button>
      </div>
    </div>
  );

  const renderProfile = () => (
    <div className="flex flex-col items-center justify-center min-h-screen p-6 animate-fade-in">
      <div className="bg-white p-8 rounded-3xl shadow-xl max-w-md w-full relative border border-indigo-50">
        <button onClick={resetApp} className="absolute top-6 left-6 text-slate-400 hover:text-slate-600">
          ← 뒤로
        </button>
        <h2 className="text-2xl font-bold text-center mb-8 mt-2">학생 정보를 알려주세요</h2>
        
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-slate-600 mb-3">학년</label>
            <div className="grid grid-cols-3 gap-3">
              {[Grade.FIRST, Grade.SECOND, Grade.THIRD].map(g => (
                <button
                  key={g}
                  onClick={() => handleProfileSelect('grade', g)}
                  className={`p-3 rounded-xl font-medium transition-all ${
                    profile.grade === g 
                      ? 'bg-indigo-600 text-white shadow-md ring-2 ring-indigo-200' 
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-600 mb-3">성별</label>
            <div className="grid grid-cols-2 gap-3">
              {[Gender.MALE, Gender.FEMALE].map(g => (
                <button
                  key={g}
                  onClick={() => handleProfileSelect('gender', g)}
                  className={`p-3 rounded-xl font-medium transition-all ${
                    profile.gender === g 
                      ? 'bg-indigo-600 text-white shadow-md ring-2 ring-indigo-200' 
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10">
          <Button 
            onClick={startQuiz} 
            fullWidth 
            disabled={!profile.grade || !profile.gender}
            className="text-lg py-4"
          >
            다음으로 <ChevronRight className="inline w-5 h-5 ml-1" />
          </Button>
        </div>
      </div>
    </div>
  );

  const renderQuiz = () => {
    const question = QUESTIONS[currentQuestionIndex];
    const progress = ((currentQuestionIndex) / QUESTIONS.length) * 100;

    return (
      <div className="flex flex-col items-center justify-center min-h-screen p-6 max-w-2xl mx-auto">
        {/* Progress Bar */}
        <div className="w-full max-w-md mb-8">
          <div className="flex justify-between text-xs font-bold text-indigo-400 mb-2">
            <span>진행률</span>
            <span>{currentQuestionIndex + 1} / {QUESTIONS.length}</span>
          </div>
          <div className="h-3 bg-indigo-100 rounded-full overflow-hidden">
            <div 
              className="h-full bg-indigo-500 transition-all duration-500 ease-out rounded-full" 
              style={{ width: `${progress}%` }} 
            />
          </div>
        </div>

        {/* Question Card */}
        <div className="bg-white p-8 rounded-3xl shadow-xl w-full border border-indigo-50 animate-slide-up">
          <h3 className="text-xl md:text-2xl font-bold text-slate-800 mb-8 leading-snug text-center break-keep">
            Q{question.id}. <br/>
            {question.question}
          </h3>
          
          <div className="space-y-4">
            {question.options.map((option, idx) => (
              <button
                key={idx}
                onClick={() => handleAnswerWrapper(option.type)}
                className="w-full p-5 text-left rounded-2xl border-2 border-slate-100 hover:border-indigo-500 hover:bg-indigo-50 transition-all duration-200 group active:scale-[0.98]"
              >
                <div className="flex items-center">
                  <div className="w-8 h-8 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center font-bold mr-4 group-hover:bg-indigo-500 group-hover:text-white transition-colors shrink-0">
                    {idx === 0 ? 'A' : 'B'}
                  </div>
                  <span className="text-slate-700 font-medium text-lg break-keep">{option.text}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  };

  const renderLoading = () => (
    <div className="flex flex-col items-center justify-center min-h-screen p-6 text-center">
      <div className="animate-bounce mb-6">
         <div className="w-24 h-24 bg-indigo-100 rounded-full flex items-center justify-center">
            <User className="w-12 h-12 text-indigo-600" />
         </div>
      </div>
      <h2 className="text-2xl font-bold text-slate-800 mb-2">성격 유형 분석 중...</h2>
      <p className="text-slate-500 animate-pulse">
        AI 선생님이 {profile.grade} {profile.gender}의<br/> 
        MBTI 결과를 분석하고 있습니다...
      </p>
    </div>
  );

  const renderResult = () => {
    if (!result) return null;
    return (
      <div className="min-h-screen bg-indigo-50 p-6">
        <div className="max-w-3xl mx-auto space-y-6 pb-12 animate-fade-in">
          
          {/* 1. MBTI Result Header */}
          <div className="bg-white rounded-3xl p-8 shadow-xl text-center relative overflow-hidden border-t-8 border-indigo-500">
             <div className="mb-2 text-indigo-600 font-extrabold tracking-widest text-sm uppercase">Your MBTI Result</div>
             <h1 className="text-6xl md:text-7xl font-black text-slate-900 mb-4 tracking-tighter">
              {result.mbti}
             </h1>
             <div className="inline-block px-6 py-2 rounded-full bg-slate-100 text-slate-700 font-semibold mb-2 text-lg">
               {result.title}
             </div>
          </div>

          {/* 2. Description */}
          <div className="bg-white rounded-3xl p-8 shadow-lg border border-indigo-50">
            <h3 className="text-xl font-bold text-slate-800 mb-4 flex items-center">
              <User className="w-6 h-6 mr-2 text-indigo-600" />
              성격 및 적성
            </h3>
            <p className="text-slate-600 leading-relaxed text-lg break-keep">
              {result.description}
            </p>
          </div>

          {/* 3. Strengths & Advice */}
          <div className="grid md:grid-cols-2 gap-6">
            {/* Strengths */}
            <div className="bg-white rounded-3xl p-6 shadow-lg border border-indigo-50">
              <div className="flex items-center mb-4">
                <div className="p-2 bg-yellow-100 rounded-lg mr-3">
                  {icons.star}
                </div>
                <h3 className="text-xl font-bold text-slate-800">나의 강점</h3>
              </div>
              <ul className="space-y-3">
                {result.strengths.map((s, i) => (
                  <li key={i} className="flex items-start">
                    <span className="mr-2 mt-1">{icons.check}</span>
                    <span className="text-slate-700 font-medium">{s}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Study Tips */}
            <div className="bg-white rounded-3xl p-6 shadow-lg border border-indigo-50">
              <div className="flex items-center mb-4">
                <div className="p-2 bg-pink-100 rounded-lg mr-3">
                  {icons.book}
                </div>
                <h3 className="text-xl font-bold text-slate-800">학습 조언</h3>
              </div>
              <p className="text-slate-700 leading-relaxed font-medium">
                {result.studyTip}
              </p>
            </div>
          </div>

          {/* 4. Recommended Careers */}
          <div className="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-3xl p-8 shadow-xl text-white">
            <div className="flex items-center mb-6">
              <div className="p-2 bg-white/20 rounded-lg mr-3">
                <Briefcase className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-bold">추천 직업 ({result.recommendedCareers.length}개)</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {result.recommendedCareers.map((job, i) => (
                <div key={i} className="flex items-center px-4 py-3 bg-white/10 backdrop-blur-sm rounded-xl font-semibold border border-white/20 hover:bg-white/20 transition-colors">
                  <span className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center text-xs mr-3 font-bold">
                    {i + 1}
                  </span>
                  {job}
                </div>
              ))}
            </div>
          </div>

          <div className="text-center pt-8">
            <Button onClick={resetApp} variant="secondary" className="mr-4">
              처음으로
            </Button>
            <Button onClick={() => window.print()} variant="primary">
              결과 저장하기
            </Button>
          </div>

        </div>
      </div>
    );
  };

  return (
    <>
      {appState === AppState.WELCOME && renderWelcome()}
      {appState === AppState.PROFILE && renderProfile()}
      {appState === AppState.QUIZ && renderQuiz()}
      {appState === AppState.LOADING && renderLoading()}
      {appState === AppState.RESULT && renderResult()}
    </>
  );
}