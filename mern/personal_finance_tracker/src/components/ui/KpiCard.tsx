import React from "react";
import { Card } from "@/components/ui/Card";
import { Skeleton } from "@/components/ui/Skeleton";

export interface KpiCardProps {
  title: string;
  value: React.ReactNode;
  icon: React.ReactNode;
  isLoading?: boolean;
}

export function KpiCard({
  title,
  value,
  icon,
  isLoading = false,
}: KpiCardProps) {
  if (isLoading) {
    return (
      <Card className="p-5 flex flex-col justify-between h-[104px] bg-white border-slate-100 shadow-sm">
        <div className="flex justify-between items-start">
          <Skeleton className="h-4 w-24" />
        </div>
        <div className="flex justify-between items-end mt-2">
          <Skeleton className="h-8 w-12" />
          <Skeleton className="h-8 w-8 rounded-lg" />
        </div>
      </Card>
    );
  }

  return (
    <Card className="p-5 flex flex-col justify-between h-[104px] bg-white border-slate-100 shadow-sm transition-all hover:shadow-md">
      <div className="flex justify-between items-start">
        <span className="text-sm text-slate-400">{title}</span>
      </div>
      <div className="flex justify-between items-end mt-2">
        <span className="text-xl font-semibold leading-none">
          {value}
        </span>
        <div>{icon}</div>
      </div>
    </Card>
  );
}

export default KpiCard;
