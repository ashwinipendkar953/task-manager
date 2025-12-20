import Header from "./Header";
import Sidebar from "./Sidebar";

export default function Layout({ children }: any) {
  return (
    <div className="flex h-screen bg-slate-100 text-slate-900">
      <Sidebar />
      <div className="flex flex-1 flex-col min-w-0">
        <Header />
        <main className="flex-1 overflow-y-auto p-4 md:px-4 md:py-2">
          <div className="mx-auto max-w-6xl">{children}</div>
        </main>
      </div>
    </div>
  );
}
