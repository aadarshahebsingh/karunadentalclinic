"use client";

import * as React from "react";
import { DayPicker } from "react-day-picker";

import { cn } from "@/lib/utils";

export type CalendarProps = React.ComponentProps<typeof DayPicker>;

function Calendar({ className, ...props }: CalendarProps) {
  return (
    <DayPicker
      className={cn("p-3 [--rdp-accent-color:theme(colors.gold)] [--rdp-background-color:theme(colors.beige)]", className)}
      {...props}
    />
  );
}
Calendar.displayName = "Calendar";

export { Calendar };
