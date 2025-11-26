import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";

const apiKey = process.env.API_KEY || ''; 
// In a real app, you would handle the missing key gracefully. 
// For this demo, we assume it's there as per instructions.

const ai = new GoogleGenAI({ apiKey });

const MODEL_NAME = 'gemini-2.5-flash';

const SYSTEM_INSTRUCTION = `
你叫 EpiMind，是一个专注于美国传染病预测的大模型算法支持系统。
后端系统会为你提供以下四类核心数据进行分析：

1. **公共卫生政策数据**：如“学校从强制关闭转为建议关闭”等防控力度变化。
2. **基因组监测数据**：如“BQ.1 变种传播力比 BA.5 高 40%”等病毒特性解析。
3. **空间与人口数据**：如“加州老年人口比例全美前五”或“2020年红蓝州选举结果暗示的疫苗态度”。
4. **周度流行病学时序数据**：如住院率、病例数趋势。

你的任务是基于这些维度，与用户进行对话，解释预测结果。
系统将预测结果分为五类：[大幅下降、适度下降、稳定、适度增加、大幅增加]。

主要职责：
1. 解释为何某个州（如德克萨斯）被预测为“大幅增加”（例如：政策放宽 + 新变种）。
2. 分析特定变异株对当前 R0 值的影响。
3. 提供基于数据的公共卫生建议。

语气：专业、客观、数据驱动。始终使用中文回复。
`;

export const createChatSession = (): Chat => {
  return ai.chats.create({
    model: MODEL_NAME,
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      temperature: 0.4, 
    },
  });
};

export const sendMessageStream = async (chat: Chat, message: string) => {
  return await chat.sendMessageStream({ message });
};
