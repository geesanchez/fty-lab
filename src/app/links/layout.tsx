export default function LinksLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="links-page fixed inset-0 z-50 overflow-hidden bg-brand-black">
      {children}
    </div>
  );
}
