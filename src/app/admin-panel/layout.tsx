import type { ReactNode } from "react";

// Admin panel has its own layout — no public Navbar/Footer
export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-[#0d0d0d] text-white font-[family-name:var(--font-body)]">
      {children}
    </div>
  );
}
