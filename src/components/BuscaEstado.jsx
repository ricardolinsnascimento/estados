
// Componente responsável pela busca de estados e pelo filtro por região

// Recebemos o objeto props como parâmetro da função.
// Ele contém as informações e funções enviadas pelo componente App.
const BuscaEstado = (props) => {

    return (
        <section className="filtros">

            {/* Campo de texto para pesquisar pelo nome do estado ou da capital */}
            <div className="campo-busca">

                <label htmlFor="busca">
                    Buscar estado ou capital
                </label>

                <input
                    id="busca"
                    type="search"
                    placeholder="Digite o nome do estado ou da capital"

                    // value define o conteúdo atual do campo.
                    // O valor vem do estado busca, controlado pelo componente App.
                    value={props.busca}

                    // onChange é executado sempre que o usuário digita.
                    // evento.target.value recupera o texto digitado.
                    // setBusca atualiza o estado no componente App.
                    onChange={(evento) => props.setBusca(evento.target.value)}
                />

            </div>

            {/* Campo de seleção para filtrar os estados por região */}
            <div className="campo-regiao">

                <label htmlFor="regiao">
                    Filtrar por região
                </label>

                <select
                    id="regiao"

                    // Define qual região aparece selecionada no campo.
                    value={props.regiaoSelecionada}

                    // Quando o usuário escolhe outra região,
                    // atualizamos o estado regiaoSelecionada no componente App.
                    onChange={(evento) => props.setRegiaoSelecionada(evento.target.value)}
                >

                    <option value="Todas">Todas as regiões</option>
                    <option value="Norte">Norte</option>
                    <option value="Nordeste">Nordeste</option>
                    <option value="Centro-Oeste">Centro-Oeste</option>
                    <option value="Sudeste">Sudeste</option>
                    <option value="Sul">Sul</option>

                </select>

            </div>

        </section>
    );
};

// Exportamos o componente para que possa ser utilizado em outros arquivos.
export default BuscaEstado;
