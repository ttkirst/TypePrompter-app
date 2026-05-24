import { getRandomPrompt, getPrompts } from "@/lib/prompts";
import PracticeShell from "@/components/practice/practice-shell";

export const metadata = {
  title: "Practice — TypePrompter",
};

export default function PracticePage() {
  const initialPrompt = getRandomPrompt();
  const allPrompts = getPrompts();

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-white">Practice</h1>
        <p className="mt-1 text-sm text-gray-500">
          Type the prompt below as quickly and accurately as you can.
        </p>
      </div>
      <PracticeShell initialPrompt={initialPrompt} allPrompts={allPrompts} />
    </div>
  );
}
