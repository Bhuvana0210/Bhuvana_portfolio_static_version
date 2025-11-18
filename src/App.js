import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Main from './components/Main';

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  // Force dark mode always ON
  React.useEffect(() => {
    document.documentElement.classList.add('dark');   // keep dark
    document.documentElement.classList.remove('light'); // remove light
    localStorage.setItem('pref-theme', 'dark'); // overwrite stored value
  }, []);

  return (
    <div className="min-h-screen bg-[#0b0b0d] text-gray-100">
      <div className="container mx-auto px-4 lg:px-6">
        <div className="flex flex-col lg:flex-row gap-6 py-6">

          <aside className="lg:w-1/3">
            <Sidebar
              sidebarOpen={sidebarOpen}
              setSidebarOpen={setSidebarOpen}
            />
          </aside>

          <main className="lg:w-2/3">
            <Main />
          </main>

        </div>
      </div>
    </div>
  );
}
