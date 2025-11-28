import { GoogleGenAI, Type, Schema } from "@google/genai";
import { UserProfile, CareerResult } from "../types";

const genAI = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateCareerAdvice = async (
  profile: UserProfile,
  mbtiCode: string
): Promise<CareerResult> => {
  const modelId = "gemini-2.5-flash";

  const prompt = `
    당신은 청소년 진로 상담 전문가입니다. 
    중학교 ${profile.grade} ${profile.gender} 학생의 MBTI 검사 결과가 **${mbtiCode}**로 나왔습니다.
    
    이 학생을 위한 진로 상담 리포트를 작성해주세요.

    [요청 사항]
    1. **mbti**: 입력된 MBTI 코드 (${mbtiCode})를 그대로 반환하세요.
    2. **title**: 이 유형의 학생을 표현하는 멋진 별명 (예: '정의로운 사회운동가', '호기심 많은 발명가' 등).
    3. **description**: 이 MBTI 유형의 성격적 특징과 학교 생활에서의 모습을 중학생 눈높이에 맞춰 따뜻하게 설명해주세요 (3~4문장).
    4. **strengths**: 이 유형이 가진 핵심 강점 3가지.
    5. **recommendedCareers**: 이 유형에게 적합한 유망 직업 5가지 이상 (미래 지향적 직업 포함).
    6. **studyTip**: 이 성격 유형이 공부할 때 효율을 높일 수 있는 꿀팁 1가지.
  `;

  const schema: Schema = {
    type: Type.OBJECT,
    properties: {
      mbti: { type: Type.STRING },
      title: { type: Type.STRING },
      description: { type: Type.STRING },
      strengths: {
        type: Type.ARRAY,
        items: { type: Type.STRING },
      },
      recommendedCareers: {
        type: Type.ARRAY,
        items: { type: Type.STRING },
      },
      studyTip: { type: Type.STRING },
    },
    required: ["mbti", "title", "description", "strengths", "recommendedCareers", "studyTip"],
  };

  try {
    const response = await genAI.models.generateContent({
      model: modelId,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: schema,
      },
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    
    return JSON.parse(text) as CareerResult;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return {
      mbti: mbtiCode,
      title: `멋진 ${mbtiCode} 학생`,
      description: "당신은 무한한 잠재력을 가진 멋진 학생이에요! 잠시 AI 연결이 원활하지 않지만, 당신의 유형은 매우 특별하답니다.",
      strengths: ["성실함", "잠재력", "열정"],
      recommendedCareers: ["다양한 분야의 전문가", "크리에이터", "연구원", "데이터 분석가", "창업가"],
      studyTip: "자신이 좋아하는 과목부터 차근차근 시작해보세요.",
    };
  }
};