import * as React from "react";
import { cn } from "@/lib/utils";

export const Input = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(({ className, type, ...props }, ref) => (
  <input
    type={type}
    className={cn(
      "flex h-12 w-full rounded-2xl border border-forest-800/10 bg-white/70 px-4 text-sm text-ink placeholder:text-muted/70 outline-none transition focus:border-forest-600/40 focus:ring-2 focus:ring-forest-600/15",
      className
    )}
    ref={ref}
    {...props}
  />
));
Input.displayName = "Input";

export const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ className, ...props }, ref) => (
  <textarea
    className={cn(
      "flex min-h-32 w-full rounded-2xl border border-forest-800/10 bg-white/70 px-4 py-3 text-sm text-ink placeholder:text-muted/70 outline-none transition focus:border-forest-600/40 focus:ring-2 focus:ring-forest-600/15",
      className
    )}
    ref={ref}
    {...props}
  />
));
Textarea.displayName = "Textarea";

export const Label = React.forwardRef<
  HTMLLabelElement,
  React.LabelHTMLAttributes<HTMLLabelElement>
>(({ className, ...props }, ref) => (
  <label
    ref={ref}
    className={cn("mb-2 block text-sm font-medium text-forest-800", className)}
    {...props}
  />
));
Label.displayName = "Label";

export const Select = React.forwardRef<
  HTMLSelectElement,
  React.SelectHTMLAttributes<HTMLSelectElement>
>(({ className, children, ...props }, ref) => (
  <select
    ref={ref}
    className={cn(
      "flex h-12 w-full rounded-2xl border border-forest-800/10 bg-white/70 px-4 text-sm text-ink outline-none transition focus:border-forest-600/40 focus:ring-2 focus:ring-forest-600/15",
      className
    )}
    {...props}
  >
    {children}
  </select>
));
Select.displayName = "Select";
