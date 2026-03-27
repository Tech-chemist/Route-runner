import { Loader2 } from "lucide-react";

export default function Loading() {
  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-gradient-to-br from-[#0a0e27] to-[#1a1f3a]">
      <Loader2 className="h-16 w-16 animate-spin text-primary" />
    </div>
  );
}
