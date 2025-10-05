import ResponseDisplay from "../ResponseDisplay";

export default function ResponseDisplayExample() {
  return (
    <div className="p-6 space-y-6">
      <ResponseDisplay
        response="Это пример успешного ответа от AI-помощника.\n\nОтвет может содержать несколько абзацев с детальной информацией по правовому вопросу."
      />
      
      <ResponseDisplay
        response="Произошла ошибка при обработке запроса."
        isError={true}
      />
    </div>
  );
}
