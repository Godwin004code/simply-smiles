import * as React from "react";
import { DayPicker } from "react-day-picker";
import { cn } from "@/lib/utils";

export type CalendarProps = React.ComponentProps<typeof DayPicker>;

export function Calendar({ className, classNames, ...props }: CalendarProps) {
  return (
    <DayPicker
      className={cn("p-3", className)}
      classNames={{
        months: "flex flex-col sm:flex-row space-y-4 sm:space-y-0",
        month: "space-y-4",
        caption: "flex items-center justify-between gap-3 px-1 text-sm font-semibold text-foreground/90",
        caption_label: "text-base font-semibold",
        nav: "flex items-center gap-2",
        nav_button:
          "h-9 w-9 rounded-md border border-input bg-background text-foreground transition-colors hover:bg-muted disabled:opacity-50",
        table: "w-full border-collapse space-y-1",
        head_row: "flex",
        head_cell:
          "text-muted-foreground rounded-md w-9 text-xs font-medium text-center",
        row: "flex w-full mt-1",
        cell:
          "relative h-9 w-9 text-center text-sm p-0 focus-within:relative focus-within:z-20",
        day: cn(
          "h-9 w-9 p-0 font-normal aria-selected:opacity-100 rounded-md transition-colors",
          "hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
        ),
        day_selected:
          "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground",
        day_today: "bg-accent/70 text-foreground",
        day_outside: "text-muted-foreground opacity-50",
        day_disabled: "opacity-30",
        day_hidden: "invisible",
        ...classNames,
      }}
      {...props}
    />
  );
}

