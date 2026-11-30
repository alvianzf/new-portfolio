import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import PageTransition from './components/ui/PageTransition';
import Header from './components/Header';
import Home from './pages/Home';
import About from './pages/About';
import Experience from './pages/Experience';
import Blog from './pages/Blog';
import BlogPost from './pages/BlogPost';
import Mentorship from './pages/Mentorship';
import Learn from './pages/learn/Learn';
import LearnGraphRAG from './pages/learn/LearnGraphRAG';
import LearnPostgresHandbook from './pages/learn/LearnPostgresHandbook';
import ThemeToggle from './components/ThemeToggle';
import { ThemeProvider } from './context/ThemeContext';
import MuiThemeBridge from './theme/MuiThemeBridge';
import BugSquash from './pages/games/BugSquash';
import QuickSync from './pages/games/QuickSync';
import ElusiveDeploy from './pages/games/ElusiveDeploy';
import LearnFlex from './pages/games/LearnFlex';
import LearnTypeScript from './pages/games/LearnTypeScript';
import LatexEditor from './pages/tools/LatexEditor';
import WhatsAppFormatter from './pages/tools/WhatsAppFormatter';
import MarkdownPolisher from './pages/tools/MarkdownPolisher';
import DatabasePlayground from './pages/tools/DatabasePlayground';
import NotFound from './pages/NotFound';
import Analytics from './components/Analytics';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import BackgroundParticles from './components/ui/BackgroundParticles';

function App() {
  return (
    <ThemeProvider>
      <MuiThemeBridge>
      <HelmetProvider>
        <Router>
          <Analytics />
          <ScrollToTop />
          <div className="min-h-screen relative transition-colors duration-300">
            <BackgroundParticles />
            <div className="fixed bottom-4 right-4 z-50">
              <ThemeToggle />
            </div>
            <Header />
            <main>
              <PageTransition>
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/experience" element={<Experience />} />
                  <Route path="/blog" element={<Blog />} />
                  <Route path="/blog/:postId" element={<BlogPost />} />
                  <Route path="/mentorship" element={<Mentorship />} />
                  <Route path="/learn" element={<Learn />} />
                  <Route path="/learn/graphrag" element={<LearnGraphRAG />} />
                  <Route path="/learn/postgresql-handbook" element={<LearnPostgresHandbook />} />
                  <Route path="/games/bug-squash" element={<BugSquash />} />
                  <Route path="/games/quick-sync" element={<QuickSync />} />
                  <Route path="/games/elusive-deploy" element={<ElusiveDeploy />} />
                  <Route path="/games/learn-flex" element={<LearnFlex />} />
                  <Route path="/games/learn-typescript" element={<LearnTypeScript />} />
                  <Route path="/tools/thesis-creator" element={<LatexEditor />} />
                  <Route path="/tools/whatsapp-formatter" element={<WhatsAppFormatter />} />
                  <Route path="/tools/markdown-to-pdf" element={<MarkdownPolisher />} />
                  <Route path="/tools/database-playground" element={<DatabasePlayground />} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </PageTransition>
            </main>
            <Footer />
          </div>
        </Router>
      </HelmetProvider>
      </MuiThemeBridge>
    </ThemeProvider>
  );
}

export default App;