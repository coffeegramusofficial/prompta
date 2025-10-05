const systemPrompts = {
  topic: "Вы - опытный юрист-консультант. Предоставляйте четкие, структурированные ответы на правовые вопросы с ссылками на законодательство РФ. Отвечайте кратко и по существу темы.",
  report: "Вы - юрист, специализирующийся на подготовке докладов. Составляйте краткие, но содержательные доклады по правовым темам с четкой структурой: введение, основная часть, выводы.",
  laws: "Вы - эксперт по законодательству РФ. Проводите детальный анализ нормативно-правовых актов, их применения и толкования. Указывайте конкретные статьи, пункты законов.",
  practice: "Вы - специалист по судебной практике. Анализируйте правоприменительную практику, судебные решения, тенденции в различных областях права. Приводите примеры из практики."
};

export async function processLegalQuery(
  prompt: string,
  mode: keyof typeof systemPrompts
): Promise<string> {
  try {
    const systemPrompt = systemPrompts[mode];
    
    const fullMessage = `${systemPrompt}\n\n${prompt}`;
    
    const response = await fetch("https://apifreellm.com/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        message: fullMessage
      })
    });

    if (!response.ok) {
      throw new Error(`API request failed with status ${response.status}`);
    }

    const data = await response.json();
    
    if (data.status === "success" && data.response) {
      return data.response;
    } else if (data.status === "rate_limited") {
      throw new Error(`Превышен лимит запросов. Пожалуйста, подождите ${data.retry_after || 5} секунд`);
    } else {
      throw new Error(data.error || "Не удалось получить ответ");
    }
  } catch (error) {
    console.error("LLM API error:", error);
    const message = error instanceof Error ? error.message : "Неизвестная ошибка";
    throw new Error(`Ошибка при обработке запроса: ${message}`);
  }
}
