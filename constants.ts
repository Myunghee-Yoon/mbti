import { Question } from './types';

export const QUESTIONS: Question[] = [
  // E vs I (Energy Source) - 6 Questions
  {
    id: 1,
    question: "주말에 자유시간이 생기면?",
    options: [
      { text: "친구들을 만나서 수다를 떨며 논다", type: 'E' },
      { text: "방에서 혼자 뒹굴거리거나 좋아하는 취미를 즐긴다", type: 'I' },
    ],
  },
  {
    id: 2,
    question: "학교에서 모둠 활동을 할 때 나는?",
    options: [
      { text: "친구들의 의견을 묻고 분위기를 주도한다", type: 'E' },
      { text: "내 맡은 역할을 조용히 처리하는 게 편하다", type: 'I' },
    ],
  },
  {
    id: 3,
    question: "새로운 친구를 사귈 때 나는?",
    options: [
      { text: "내가 먼저 다가가서 말을 건다", type: 'E' },
      { text: "친구가 말을 걸어줄 때까지 기다린다", type: 'I' },
    ],
  },
  {
    id: 4,
    question: "친구가 갑자기 '지금 나와!'라고 부르면?",
    options: [
      { text: "좋아! 바로 나간다", type: 'E' },
      { text: "갑작스러운 약속은 좀 부담스럽다", type: 'I' },
    ],
  },
  {
    id: 5,
    question: "나의 평소 목소리 크기나 리액션은?",
    options: [
      { text: "크고 활기찬 편이다", type: 'E' },
      { text: "차분하고 조용한 편이다", type: 'I' },
    ],
  },
  {
    id: 6,
    question: "고민이 생겼을 때 나는?",
    options: [
      { text: "친구들에게 털어놓고 이야기하며 푼다", type: 'E' },
      { text: "혼자 생각하며 정리할 시간을 갖는다", type: 'I' },
    ],
  },

  // S vs N (Information Perception) - 6 Questions
  {
    id: 7,
    question: "영화를 고를 때 나는?",
    options: [
      { text: "현실적이고 공감 가는 이야기가 좋다", type: 'S' },
      { text: "상상력이 풍부한 판타지나 SF가 좋다", type: 'N' },
    ],
  },
  {
    id: 8,
    question: "길을 설명할 때 나는?",
    options: [
      { text: "'큰 마트 지나서 100m 직진해'처럼 구체적으로 말한다", type: 'S' },
      { text: "'저기 느낌 있는 카페 근처야'처럼 감으로 말한다", type: 'N' },
    ],
  },
  {
    id: 9,
    question: "수업 시간에 더 흥미로운 것은?",
    options: [
      { text: "확실한 정답과 구체적인 사실 배우기", type: 'S' },
      { text: "새로운 이론이나 '만약에?'라는 상상하기", type: 'N' },
    ],
  },
  {
    id: 10,
    question: "무언가를 만들 때 나는?",
    options: [
      { text: "설명서를 꼼꼼히 보고 따라한다", type: 'S' },
      { text: "내 마음대로 새로운 방법을 시도해본다", type: 'N' },
    ],
  },
  {
    id: 11,
    question: "친구를 볼 때 나는?",
    options: [
      { text: "친구가 입은 옷이나 행동 등 눈에 보이는 것에 집중한다", type: 'S' },
      { text: "친구의 기분이나 숨겨진 의도를 파악하려 한다", type: 'N' },
    ],
  },
  {
    id: 12,
    question: "미래에 대해 생각할 때?",
    options: [
      { text: "당장 내일 뭐 할지, 현실적인 계획을 세운다", type: 'S' },
      { text: "먼 훗날 나의 멋진 모습을 상상하곤 한다", type: 'N' },
    ],
  },

  // T vs F (Judgment/Decision Making) - 6 Questions
  {
    id: 13,
    question: "친구가 시험을 망쳐서 우울해할 때 나는?",
    options: [
      { text: "'다음엔 어떤 걸 더 공부하면 될까?' 해결책을 준다", type: 'T' },
      { text: "'많이 속상했겠다...' 같이 슬퍼하며 위로한다", type: 'F' },
    ],
  },
  {
    id: 14,
    question: "조별 과제에서 친구가 실수를 했다면?",
    options: [
      { text: "실수는 실수! 따끔하게 지적해서 고치게 한다", type: 'T' },
      { text: "친구가 무안할까 봐 좋게 돌려서 말한다", type: 'F' },
    ],
  },
  {
    id: 15,
    question: "내가 듣고 싶은 칭찬은?",
    options: [
      { text: "너 진짜 똑똑하다! 일 잘한다!", type: 'T' },
      { text: "너는 정말 따뜻하고 좋은 사람이야!", type: 'F' },
    ],
  },
  {
    id: 16,
    question: "결정을 내려야 할 때 더 중요한 것은?",
    options: [
      { text: "누가 봐도 타당한 논리와 원칙", type: 'T' },
      { text: "나와 주변 사람들의 감정과 관계", type: 'F' },
    ],
  },
  {
    id: 17,
    question: "토론할 때 나는?",
    options: [
      { text: "내 주장이 맞다는 걸 논리적으로 증명하고 싶다", type: 'T' },
      { text: "상대방 기분이 상하지 않게 조화롭게 끝내고 싶다", type: 'F' },
    ],
  },
  {
    id: 18,
    question: "슬픈 영화를 볼 때 나는?",
    options: [
      { text: "영화는 영화일 뿐, 눈물은 잘 안 난다", type: 'T' },
      { text: "주인공에게 몰입해서 펑펑 운다", type: 'F' },
    ],
  },

  // J vs P (Lifestyle/Structure) - 7 Questions
  {
    id: 19,
    question: "시험 기간 공부 계획은?",
    options: [
      { text: "일별, 시간별로 꼼꼼하게 계획표를 짠다", type: 'J' },
      { text: "그날그날 컨디션에 따라 공부하고 싶은 걸 한다", type: 'P' },
    ],
  },
  {
    id: 20,
    question: "방 청소 스타일은?",
    options: [
      { text: "항상 물건이 제자리에 정리되어 있다", type: 'J' },
      { text: "어지러워 보여도 나름의 질서가 있다", type: 'P' },
    ],
  },
  {
    id: 21,
    question: "약속 시간 10분 전, 나는?",
    options: [
      { text: "이미 도착해 있거나 도착 직전이다", type: 'J' },
      { text: "이제 막 출발했거나 조금 늦을 것 같다", type: 'P' },
    ],
  },
  {
    id: 22,
    question: "여행 가방을 쌀 때?",
    options: [
      { text: "필요한 물건 리스트를 적어서 챙긴다", type: 'J' },
      { text: "생각나는 대로 가방에 툭툭 던져 넣는다", type: 'P' },
    ],
  },
  {
    id: 23,
    question: "숙제나 과제는?",
    options: [
      { text: "미리미리 해서 끝내놔야 마음이 편하다", type: 'J' },
      { text: "마감 기한이 다가와야 집중력이 생긴다", type: 'P' },
    ],
  },
  {
    id: 24,
    question: "예상치 못한 일이 생겨서 계획이 틀어지면?",
    options: [
      { text: "매우 스트레스를 받고 당황한다", type: 'J' },
      { text: "그럴 수도 있지! 상황에 맞춰 융통성 있게 대처한다", type: 'P' },
    ],
  },
  {
    id: 25,
    question: "게임을 할 때 나는?",
    options: [
      { text: "규칙과 공략을 먼저 완벽하게 숙지한다", type: 'J' },
      { text: "일단 시작해서 부딪히며 배운다", type: 'P' },
    ],
  },
];