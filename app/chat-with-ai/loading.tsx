import { FC } from "react";

const Loading: FC = () => {
  return (
    <section className="bg-slate-900 min-h-screen text-white flex flex-col justify-between animate-pulse">
      <header className="flex flex-col items-center justify-center">
        <div className="flex items-center gap-10 justify-between">
          <div className="w-20 h-8 bg-slate-700 rounded"></div>
          <div className="w-40 h-8 bg-slate-700 rounded"></div>
        </div>
        <div className="w-64 h-4 bg-slate-700 rounded mt-4"></div>
      </header>
      <div className="flex-1 flex flex-col items-center justify-center">
        <div className="w-3/4 h-6 bg-slate-700 rounded mb-4"></div>
        <div className="w-3/4 h-6 bg-slate-700 rounded mb-4"></div>
        <div className="w-3/4 h-6 bg-slate-700 rounded mb-4"></div>
      </div>
      <footer className="flex justify-center py-4">
        <div className="w-32 h-8 bg-slate-700 rounded"></div>
      </footer>
    </section>
  );
};

export default Loading;
