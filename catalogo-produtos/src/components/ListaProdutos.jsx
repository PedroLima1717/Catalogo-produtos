import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

function ListaProdutos() {
    const [produtos, setProdutos] = useState([]);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState(false);

    useEffect(() => {
        fetch('https://fakestoreapi.com/products')
            .then((resposta) => {
                if (!resposta.ok) throw new Error('Erro ao buscar produtos');
                return resposta.json();
            })
            .then((dados) => {
                setProdutos(dados);
                setCarregando(false);
            })
            .catch(() => {
                setErro(true);
                setCarregando(false);
            });
    }, []);

    if (carregando) {
        return (
            <div className="estado-loading">
                <h2>Carregando produtos... 🛍️</h2>
            </div>
        );
    }

    if (erro) {
        return (
            <div className="estado-erro">
                <h2>Erro ao carregar produtos.</h2>
                <p style={{ color: 'var(--blanc-dim)', marginTop: '8px' }}>
                    Tente novamente mais tarde.
                </p>
            </div>
        );
    }

    return (
        <div className="page-container">
            <h1 className="vitrine-heading">
                Nossa
                <br />
                <span>Loja</span>
            </h1>
            <p className="vitrine-sub">{produtos.length} produtos disponíveis</p>

            <div className="produtos-grid">
                {produtos.map((produto) => (
                    <div className="produto-card" key={produto.id}>
                        <div className="img-wrap">
                            <img src={produto.image} alt={produto.title} />
                        </div>
                        <div className="card-body">
                            <p className="categoria">{produto.category}</p>
                            <h3 className="titulo">{produto.title}</h3>
                            <p className="preco">R$ {produto.price.toFixed(2)}</p>
                            <Link to={`/produtos/${produto.id}`} className="btn-detalhes">
                                Ver Detalhes
                            </Link>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default ListaProdutos;
