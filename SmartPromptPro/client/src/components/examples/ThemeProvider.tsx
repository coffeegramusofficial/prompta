import { ThemeProvider, useTheme } from "../ThemeProvider";
import { Button } from "@/components/ui/button";

function ThemeDemo() {
  const { theme, toggleTheme } = useTheme();
  
  return (
    <div className="p-6 space-y-4">
      <p>Current theme: <strong>{theme}</strong></p>
      <Button onClick={toggleTheme}>Toggle Theme</Button>
    </div>
  );
}

export default function ThemeProviderExample() {
  return (
    <ThemeProvider>
      <ThemeDemo />
    </ThemeProvider>
  );
}
