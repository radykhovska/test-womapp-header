import "./styles/index.css";

import { Header } from "./components/Header";
import { TextBlock } from "./components/TextBlock";

function App() {
  return (
    <div className="bg-[#E5E5DC] dark:bg-[#1a1a1a] min-h-screen">
      <Header />
      <main className="max-w-3xl mx-auto">
        <TextBlock />
      </main>
    </div>
  );
}

export default App;
