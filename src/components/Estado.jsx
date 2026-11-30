// Componente responsável por apresentar as informações de um estado.
//
// Os dados são recebidos por props pelo componente App.
// Cada cartão recebe nome, sigla, capital, região e imagem da bandeira.

const Estado = ({ nome, sigla, capital, regiao, bandeira }) => {
    return (
        <article className="estado">

            {/* Exibe a imagem da bandeira.
                O atributo alt descreve a imagem para acessibilidade. */}
            <img
                src={bandeira}
                alt={`Bandeira de ${nome}`}
            />

            {/* Nome completo do estado */}
            <h2>{nome}</h2>

            {/* Sigla do estado */}
            <p className="sigla">{sigla}</p>

            {/* Capital recebida diretamente da BrasilAPI */}
            <p><span>Capital:</span> {capital}</p>

            {/* Região à qual o estado pertence */}
            <p className="regiao">{regiao}</p>
        </article>
    );
};

// Exporta o componente para ser utilizado no App.jsx.
export default Estado;
