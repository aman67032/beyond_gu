export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="app-shell p-4">
      <div className="max-w-[512px] w-full mx-auto">{children}</div>
    </div>
  );
}


