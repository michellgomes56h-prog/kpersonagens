import * as React from "react";

import { cn } from "@/lib/utils";
import { campoBase } from "@/components/ui/input";

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return <textarea className={cn(campoBase, "min-h-28 py-3", className)} {...props} />;
}

export { Textarea };
