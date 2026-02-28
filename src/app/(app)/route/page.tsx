import { RouteOptimizer } from "@/components/route/route-optimizer";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Bot } from "lucide-react";

export default function RoutePage() {
  return (
    <div className="space-y-8">
      <Alert className="bg-primary/10 border-primary/20">
        <Bot className="h-4 w-4 !text-primary" />
        <AlertTitle className="font-bold text-primary">AI-Powered Route Optimization</AlertTitle>
        <AlertDescription className="text-primary/80">
          This tool analyzes all your high-priority tasks and overflowing smart bins to generate the most efficient collection route. Save time and fuel with a single click.
        </AlertDescription>
      </Alert>

      <RouteOptimizer />
    </div>
  );
}
