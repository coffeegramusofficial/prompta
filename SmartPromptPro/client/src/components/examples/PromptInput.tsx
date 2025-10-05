import PromptInput from "../PromptInput";

export default function PromptInputExample() {
  const handleSubmit = (prompt: string) => {
    console.log("Submitted:", prompt);
  };
  
  return (
    <div className="p-6">
      <PromptInput onSubmit={handleSubmit} isLoading={false} />
    </div>
  );
}
