import TTSPolicy from "@/components/TTSPolicy";

export default function TTSPolicyPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <h1 className="sr-only">CriderGPT Text-to-Speech Policy</h1>
        <TTSPolicy />
      </div>
    </div>
  );
}