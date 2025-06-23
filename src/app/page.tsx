import Image from "next/image";
import bg from "../../public/background.jpg";
import UserInput from "@/components/ui/deep research/UserInput";
import QnA from "@/components/ui/deep research/QnA";
import { GridBackground } from "@/components/ui/GridBackground";

export default function Home() {
  return (
    <main className="min-h-screen w-full flex flex-col items-center justify-start gap-8 py-16">
      <GridBackground />

      <div className="flex flex-col items-center gap-4">
        <h1
          className="text-5xl sm:text-8xl font-bold font-dancing-script italic
            text-[#f3f4f6] drop-shadow-[0_2px_8px_rgba(0,0,0,0.25)]"
        >
          Deep Research
        </h1>
        <p
          className="text-lg sm:text-xl font-medium text-[#e5e7eb] text-center max-w-[90vw] sm:max-w-[50vw] drop-shadow-[0_1px_4px_rgba(0,0,0,0.18)]"
        >
          Enter a topic and answer a few questions to generate a comprehensive research report.
        </p>
      </div>

      <UserInput />
      <QnA />
    </main>
  );
}