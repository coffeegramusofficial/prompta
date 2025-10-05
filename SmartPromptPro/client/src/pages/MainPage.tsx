import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import Header from "@/components/Header";
import ModeSelector, { type LegalMode } from "@/components/ModeSelector";
import PromptInput from "@/components/PromptInput";
import ResponseDisplay from "@/components/ResponseDisplay";
import type { AIRequest, AIResponse } from "@shared/schema";

export default function MainPage() {
  const [selectedMode, setSelectedMode] = useState<LegalMode>("topic");
  const [response, setResponse] = useState("");
  const [isError, setIsError] = useState(false);

  const mutation = useMutation({
    mutationFn: async (data: AIRequest) => {
      const res = await apiRequest("POST", "/api/chat", data);
      return await res.json() as AIResponse;
    },
    onSuccess: (data) => {
      setResponse(data.response);
      setIsError(false);
    },
    onError: (error: Error) => {
      setResponse(error.message || "Произошла ошибка при обработке запроса");
      setIsError(true);
    },
  });

  const handleSubmit = async (prompt: string) => {
    mutation.mutate({
      prompt,
      mode: selectedMode,
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto max-w-5xl px-6 py-12">
        <div className="space-y-8">
          <div className="space-y-3 text-center">
            <h2 className="text-3xl font-bold tracking-tight">
              Ваш AI-помощник по правовым вопросам
            </h2>
            <p className="text-muted-foreground">
              Выберите режим работы и задайте вопрос
            </p>
          </div>

          <div className="space-y-6">
            <div className="space-y-3">
              <label className="text-sm font-medium">Режим работы:</label>
              <ModeSelector
                selectedMode={selectedMode}
                onModeChange={setSelectedMode}
              />
            </div>

            <PromptInput
              onSubmit={handleSubmit}
              isLoading={mutation.isPending}
            />

            <ResponseDisplay
              response={response}
              isError={isError}
            />
          </div>
        </div>
      </main>
    </div>
  );
}
