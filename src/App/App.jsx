import './App.css';
import Sidebar from '../componentes/Sidebar/Sidebar';
import Header from '../componentes/Header/Header';
import Tarefas from '../componentes/Tarefas/Tarefas';
import { Route, Routes } from 'react-router-dom';

function App() {
  
  return (
    <>
      <Header />
      <div className="div-conteudo-principal">
        <Sidebar />
        <main className='tarefas-principal'>
        <Routes>
          <Route path="/" element={<Tarefas filtro="todas" />} />
          <Route path="/completas" element={<Tarefas filtro="completas" />} />
          <Route path="/favoritas" element={<Tarefas filtro="favoritas" />} />
        </Routes>
        </main>
        
      </div>
    </>
  );
}

export default App;

