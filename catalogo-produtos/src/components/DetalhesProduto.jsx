import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

function DetalhesProduto() {
    const { id } = useParams();
    const [produto, setProduto] = useState(null);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState(false);

    useEffect(() => {
        if (!id) return;

        let ativo = true;

        const carregarProduto = async () => {
            try {
                setCarregando(true);
                setErro(false);

                const resposta = await fetch(`https://fakestoreapi.com/products/${id}`);
                if (!resposta.ok) throw new Error('Produto não encontrado');

                const dados = await resposta.json();
                if (!dados) throw new Error('Produto inexistente');

                if (ativo) {
                    setProduto(dados);
                    setCarregando(false);
                }
            } catch {
                if (ativo) {
                    setErro(true);
                    setCarregando(false);
                }
            }
        };

        carregarProduto();

        return () => {
            ativo = false;
        };
    }, [id]);

    if (carregando) {
        return (
            <div className="estado-loading">
                <h2>Buscando produto... 📦</h2>
            </div>
        );
    }

    if (erro || !produto) {
        return (
            <div className="estado-erro">
                <h2>Produto não encontrado! 🚫</h2>
                <Link to="/" className="btn-voltar" style={{ marginTop: '24px' }}>
                    Voltar para a loja
                </Link>
            </div>
        );
    }

    const rateToStars = (rate) => {
        const full = Math.round(rate);
        return '★'.repeat(full) + '☆'.repeat(5 - full);
    };

    return (
        <div className="detalhe-wrap">
            {/* Coluna da imagem */}
            <div className="detalhe-img-col">
                <img src={produto.image} alt={produto.title} />
            </div>

            {/* Coluna de informações */}
            <div className="detalhe-info-col">
                <p className="detalhe-categoria">{produto.category}</p>
                <h1 className="detalhe-titulo">{produto.title}</h1>
                <p className="detalhe-preco">R$ {produto.price.toFixed(2)}</p>

                <div className="detalhe-divider" />

                <p className="detalhe-descricao">{produto.description}</p>

                {produto.rating && (
                    <div className="detalhe-avaliacao">
                        <span className="stars">{rateToStars(produto.rating.rate)}</span>
                        <strong>{produto.rating.rate} / 5</strong>
                        <span className="count">({produto.rating.count} avaliações)</span>
                    </div>
                )}

                <div>
                    <Link to="/" className="btn-voltar">
                        Voltar para a Loja
                    </Link>
                </div>
            </div>
        </div>
    );
}

export default DetalhesProduto;
