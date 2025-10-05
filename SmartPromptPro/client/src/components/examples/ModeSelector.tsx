import { useState } from "react";
import ModeSelector, { type LegalMode } from "../ModeSelector";

export default function ModeSelectorExample() {
  const [mode, setMode] = useState<LegalMode>("topic");
  
  return (
    <div className="p-6 space-y-4">
      <ModeSelector selectedMode={mode} onModeChange={setMode} />
      <p className="text-sm text-muted-foreground">Selected: {mode}</p>
    </div>
  );
}
