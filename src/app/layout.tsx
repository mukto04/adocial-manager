// The real root layout (with <html>) lives in app/[locale]/layout.tsx.
// This pass-through exists so app/not-found.tsx has a parent.
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return children;
}
