import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { AlertCircle, CheckCircle2, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

export interface ResponseDisplayProps {
  response: string;
  isError?: boolean;
}

export default function ResponseDisplay({ response, isError }: ResponseDisplayProps) {
  const { toast } = useToast();

  const handleCopy = () => {
    navigator.clipboard.writeText(response);
    toast({
      title: "Скопировано",
      description: "Ответ скопирован в буфер обмена",
    });
  };

  if (!response) return null;

  return (
    <Card className="animate-in fade-in slide-in-from-top-4 duration-300">
      <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-4">
        <div className="flex items-center gap-2">
          {isError ? (
            <AlertCircle className="h-5 w-5 text-destructive" />
          ) : (
            <CheckCircle2 className="h-5 w-5 text-chart-2" />
          )}
          <h3 className="font-semibold">
            {isError ? "Ошибка" : "Ответ"}
          </h3>
        </div>
        
        {!isError && (
          <Button
            size="icon"
            variant="ghost"
            onClick={handleCopy}
            data-testid="button-copy"
          >
            <Copy className="h-4 w-4" />
          </Button>
        )}
      </CardHeader>
      
      <CardContent>
        <div 
          className={`prose prose-sm max-w-none leading-relaxed ${
            isError ? "text-destructive" : ""
          }`}
          data-testid="text-response"
        >
          {response.split('\n').map((paragraph, idx) => (
            <p key={idx} className="mb-3 last:mb-0">
              {paragraph}
            </p>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
