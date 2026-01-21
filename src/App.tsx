import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { HomePage } from './pages/HomePage';
import { TodoDetailsPage } from './pages/TodoDetailsPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/todo/:id" element={<TodoDetailsPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
