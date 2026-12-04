// Remounts on every navigation, giving each page a short cross-fade (removed under reduced motion).
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-fade">{children}</div>
}
