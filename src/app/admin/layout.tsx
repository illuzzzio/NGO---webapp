import { ReactNode } from 'react';

export default function AdminLayout({ children }: { children: ReactNode }) {
  // This could include admin-specific navigation, headers, etc.
  return <div className="admin-layout">{children}</div>;
}
