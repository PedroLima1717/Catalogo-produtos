import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import ListaProdutos from './components/ListaProdutos';
import DetalhesProduto from './components/DetalhesProduto';
import './App.css';

function App() {
    return (
        <BrowserRouter>
            <header className="app-header">
                <Link to="/" className="logo" style={{ textDecoration: 'none' }}>
                    NOIR<span>SHOP</span>
                </Link>
            </header>

            <Routes>
                <Route path="/" element={<ListaProdutos />} />
                <Route path="/produtos/:id" element={<DetalhesProduto />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
