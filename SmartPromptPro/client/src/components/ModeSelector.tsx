import { BookOpen, FileText, Gavel, Scale } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export type LegalMode = "topic" | "report" | "laws" | "practice";

export interface ModeSelectorProps {
  selectedMode: LegalMode;
  onModeChange: (mode: LegalMode) => void;
}

const modes = [
  {
    id: "topic" as LegalMode,
    label: "Ответ по теме",
    icon: Gavel,
    description: "Получите четкий ответ на конкретный правовой вопрос"
  },
  {
    id: "report" as LegalMode,
    label: "Быстрый доклад",
    icon: FileText,
    description: "Краткий структурированный доклад по теме"
  },
  {
    id: "laws" as LegalMode,
    label: "Анализ законов",
    icon: Scale,
    description: "Детальный анализ нормативно-правовых актов"
  },
  {
    id: "practice" as LegalMode,
    label: "Анализ практики",
    icon: BookOpen,
    description: "Анализ судебной и правоприменительной практики"
  }
];

export default function ModeSelector({ selectedMode, onModeChange }: ModeSelectorProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {modes.map(mode => {
        const Icon = mode.icon;
        const isSelected = selectedMode === mode.id;
        
        return (
          <Badge
            key={mode.id}
            variant={isSelected ? "default" : "outline"}
            className="cursor-pointer px-4 py-2 hover-elevate active-elevate-2"
            onClick={() => onModeChange(mode.id)}
            data-testid={`badge-mode-${mode.id}`}
            title={mode.description}
          >
            <Icon className="mr-2 h-4 w-4" />
            {mode.label}
          </Badge>
        );
      })}
    </div>
  );
}
