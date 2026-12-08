import * as React from "react";

import { cn } from "@/lib/utils";

export const campoBase =
  "w-full rounded-xl border-2 border-input bg-background px-4 text-base text-foreground placeholder:text-foreground/60 aria-[invalid=true]:border-4";

function Input({ className, ...props }: React.ComponentProps<"input">) {
  return <input className={cn(campoBase, "h-12", className)} {...props} />;
}

export { Input };
