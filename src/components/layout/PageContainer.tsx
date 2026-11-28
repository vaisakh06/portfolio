import type { ReactNode } from "react";

interface PageContainerProps {
  children: ReactNode;
  className?: string;
}

export function PageContainer({
  children,
  className = "",
}: PageContainerProps) {
  return (
    <div className={`px-5 py-14 sm:px-8 sm:py-20 lg:px-10 lg:py-24 ${className}`}>
      {children}
    </div>
  );
}
