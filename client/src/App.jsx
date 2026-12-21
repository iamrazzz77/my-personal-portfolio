import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { ThemeProvider } from './context/ThemeContext';
import { CommandPaletteProvider } from './context/CommandPaletteContext';
import { AuthProvider } from './context/AuthContext';
import { LiveWorkProvider } from './context/LiveWorkContext';
import { AiAssistantProvider } from './context/AiAssistantContext';

import { Navbar } from './components/common/Navbar';
import { Footer } from './components/common/Footer';
import { CommandPalette } from './components/common/CommandPalette';
import { AiAssistantDrawer } from './components/ai/AiAssistantDrawer';
import { ScrollToHashElement } from './components/common/ScrollToHashElement';
import { CustomCursor } from './components/common/CustomCursor';

import { Home } from './pages/Home';

const ProjectsPage = lazy(() => import('./pages/ProjectsPage').then(m => ({ default: m.ProjectsPage })));
const ProjectDetail = lazy(() => import('./pages/ProjectDetail').then(m => ({ default: m.ProjectDetail })));
const BlogPage = lazy(() => import('./pages/BlogPage').then(m => ({ default: m.BlogPage })));
const BlogDetail = lazy(() => import('./pages/BlogDetail').then(m => ({ default: m.BlogDetail })));
const AdminLogin = lazy(() => import('./pages/AdminLogin').then(m => ({ default: m.AdminLogin })));
const AdminDashboard = lazy(() => import('./pages/AdminDashboard').then(m => ({ default: m.AdminDashboard })));
const ResumePage = lazy(() => import('./pages/ResumePage').then(m => ({ default: m.ResumePage })));
const NotFound = lazy(() => import('./pages/NotFound').then(m => ({ default: m.NotFound })));

const PageLoader = () => (
  <div className="min-h-[60vh] flex items-center justify-center">
    <div className="w-8 h-8 rounded-full border-2 border-sky-500/30 border-t-sky-400 animate-spin" />
  </div>
);

export function App() {
  return (
    <HelmetProvider>
      <ThemeProvider>
        <AuthProvider>
          <LiveWorkProvider>
            <AiAssistantProvider>
              <CommandPaletteProvider>
                <Router>
                  <CustomCursor />
                  <ScrollToHashElement />
                  <div className="flex flex-col min-h-screen bg-[#0a0e17] text-slate-100 transition-colors duration-300">
                    <Navbar />
                    <CommandPalette />
                    <AiAssistantDrawer />
                    <div className="flex-grow">
                      <Suspense fallback={<PageLoader />}>
                        <Routes>
                          <Route path="/" element={<Home />} />
                          <Route path="/resume" element={<ResumePage />} />
                          <Route path="/projects" element={<ProjectsPage />} />
                          <Route path="/projects/:slug" element={<ProjectDetail />} />
                          <Route path="/blog" element={<BlogPage />} />
                          <Route path="/blog/:slug" element={<BlogDetail />} />
                          <Route path="/admin/login" element={<AdminLogin />} />
                          <Route path="/admin/dashboard" element={<AdminDashboard />} />
                          <Route path="*" element={<NotFound />} />
                        </Routes>
                      </Suspense>
                    </div>
                    <Footer />
                  </div>
                </Router>
              </CommandPaletteProvider>
            </AiAssistantProvider>
          </LiveWorkProvider>
        </AuthProvider>
      </ThemeProvider>
    </HelmetProvider>
  );
}

export default App;
