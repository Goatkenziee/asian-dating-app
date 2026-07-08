import { ReactNode } from "react";

export function Card({ className = "", children, ...props }: { className?: string; children: ReactNode; [key: string]: any }) {
  return (
    <div className={"rounded-xl border bg-card text-card-foreground shadow-sm " + className} {...props}>
      {children}
    </div>
  );
}

export function CardHeader({ className = "", children }: { className?: string; children: ReactNode }) {
  return <div className={"flex items-center justify-between border-b px-5 py-4 " + className}>{children}</div>;
}

export function CardTitle({ className = "", children }: { className?: string; children: ReactNode }) {
  return <h3 className={"text-base font-semibold " + className}>{children}</h3>;
}

export function CardContent({ className = "", children }: { className?: string; children: ReactNode }) {
  return <div className={"p-5 " + className}>{children}</div>;
}