import MainPage from "../../pages/MainPage";
import { ThemeProvider } from "../ThemeProvider";

export default function MainPageExample() {
  return (
    <ThemeProvider>
      <MainPage />
    </ThemeProvider>
  );
}
