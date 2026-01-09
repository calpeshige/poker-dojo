import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { HandRanking } from './components/HandRanking';
import { Rules } from './pages/Rules';
import { Actions } from './pages/Actions';
import { Strategy } from './pages/Strategy';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/rules" element={<Rules />} />
          <Route path="/hands" element={<HandRanking />} />
          <Route path="/actions" element={<Actions />} />
          <Route path="/strategy" element={<Strategy />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
