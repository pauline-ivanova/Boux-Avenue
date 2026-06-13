import { ArrowDown } from "lucide-react";

export function StoryTransition({ text }: { text: string }) {
  return (
    <div className="flex flex-col items-center justify-center text-center space-y-8 w-full h-full px-4">
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-medium text-zinc-400 max-w-4xl tracking-tight leading-snug">
        {text}
      </h2>
      <div className="w-14 h-14 rounded-full bg-zinc-100 flex items-center justify-center animate-bounce">
        <ArrowDown className="w-7 h-7 text-zinc-400" />
      </div>
    </div>
  );
}
