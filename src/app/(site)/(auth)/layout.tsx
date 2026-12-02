import type { ReactNode } from "react";
import { BrandMark } from "@/components/brand";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="photo-pattern">
      <div className="page flex min-h-[76vh] items-center justify-center py-12 sm:py-16">
        <div className="rise-in w-full max-w-md rounded-3xl border border-line/80 bg-paper p-8 shadow-gallery sm:p-10">
          <div className="mb-3 flex flex-col items-center gap-2">
            <BrandMark className="h-10 w-10 text-saffron" />
            <div className="section-divider w-24" />
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}
