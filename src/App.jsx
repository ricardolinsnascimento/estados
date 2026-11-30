
// Importação dos hooks useState e useEffect do React
import { useEffect, useState } from "react";

// Importação dos componentes utilizados na aplicação
import Estado from "./components/Estado";
import BuscaEstado from "./components/BuscaEstado";

// Importação do arquivo de estilos CSS
import "./App.css";

// Importação das imagens das bandeiras dos estados
import AC from "./assets/bandeiras/AC.svg";
import AL from "./assets/bandeiras/AL.svg";
import AP from "./assets/bandeiras/AP.svg";
import AM from "./assets/bandeiras/AM.svg";
import BA from "./assets/bandeiras/BA.svg";
import CE from "./assets/bandeiras/CE.svg";
import DF from "./assets/bandeiras/DF.svg";
import ES from "./assets/bandeiras/ES.svg";
import GO from "./assets/bandeiras/GO.svg";
import MA from "./assets/bandeiras/MA.svg";
import MT from "./assets/bandeiras/MT.svg";
import MS from "./assets/bandeiras/MS.svg";
import MG from "./assets/bandeiras/MG.svg";
import PA from "./assets/bandeiras/PA.svg";
import PB from "./assets/bandeiras/PB.svg";
import PR from "./assets/bandeiras/PR.svg";
import PE from "./assets/bandeiras/PE.svg";
import PI from "./assets/bandeiras/PI.svg";
import RJ from "./assets/bandeiras/RJ.svg";
import RN from "./assets/bandeiras/RN.svg";
import RS from "./assets/bandeiras/RS.svg";
import RO from "./assets/bandeiras/RO.svg";
import RR from "./assets/bandeiras/RR.svg";
import SC from "./assets/bandeiras/SC.svg";
import SP from "./assets/bandeiras/SP.svg";
import SE from "./assets/bandeiras/SE.svg";
import TO from "./assets/bandeiras/TO.svg";

// Criamos um objeto que relaciona a sigla de cada estado
// com o arquivo de imagem da sua respectiva bandeira.
// Por exemplo: bandeiras["MS"] retorna a imagem de Mato Grosso do Sul.
const bandeiras = {
    AC, AL, AP, AM, BA, CE, DF, ES, GO, MA,
    MT, MS, MG, PA, PB, PR, PE, PI, RJ, RN,
    RS, RO, RR, SC, SP, SE, TO
};

// Componente principal da aplicação
const App = () => {

    // useState cria os estados (variáveis) que serão utilizados na aplicação.

    // Armazena a lista de estados recebida da API.
    // Inicialmente, o array está vazio.
    const [estados, setEstados] = useState([]);

    // Armazena o texto digitado no campo de busca.
    const [busca, setBusca] = useState("");

    // Armazena a região selecionada pelo usuário.
    // O valor inicial é "Todas", para exibir todos os estados.
    const [regiaoSelecionada, setRegiaoSelecionada] = useState("Todas");


    // useEffect executa uma ação quando o componente é carregado.
    // Neste caso, será utilizado para consultar a API.
    useEffect(() => {

        // fetch() realiza uma requisição à API da BrasilAPI.
        fetch("https://brasilapi.com.br/api/ibge/uf/v1")

            // then() recebe a resposta da API e converte os dados para JSON.
            .then((response) => response.json())

            // O segundo then() recebe os dados convertidos.
            // setEstados() armazena esses dados no estado estados.
            .then((dados) => {
                setEstados(dados);
            });

    // O array vazio indica que o useEffect será executado
    // somente quando o componente for carregado pela primeira vez.
    }, []);


    // filter() percorre o array de estados e cria um novo array
    // contendo somente os estados que atendem aos critérios da busca.
    const estadosFiltrados = estados.filter((estado) => {

        // toLowerCase() transforma os textos em letras minúsculas.
        // Isso permite realizar a busca sem diferenciar maiúsculas e minúsculas.
        const termoBusca = busca.toLowerCase();

        const nomeEstado = estado.nome.toLowerCase();

        const nomeCapital = estado.capital.toLowerCase();


        // includes() verifica se o texto pesquisado está presente
        // no nome do estado ou no nome da capital.
        const correspondeBusca =
            nomeEstado.includes(termoBusca) ||
            nomeCapital.includes(termoBusca);


        // Verifica se o estado pertence à região selecionada.
        // Se a opção "Todas" estiver selecionada, todos os estados
        // serão considerados, independentemente da região.
        const correspondeRegiao =
            regiaoSelecionada === "Todas" ||
            estado.regiao.nome === regiaoSelecionada;


        // O estado será exibido somente se atender aos dois critérios:
        // corresponder à busca e pertencer à região selecionada.
        return correspondeBusca && correspondeRegiao;

    });


    // Retorno da interface da aplicação
    return (
        <div className="pagina">

            {/* Cabeçalho da aplicação */}
            <header className="cabecalho">
                <h1>Estados Brasileiros</h1>
                <p>Conheça as bandeiras, capitais e regiões do Brasil</p>
            </header>


            <main>

                {/* Componente responsável pelo campo de busca e pelo filtro.
                    Enviamos os estados e as funções de atualização por props. */}
                <BuscaEstado
                    busca={busca}
                    setBusca={setBusca}
                    regiaoSelecionada={regiaoSelecionada}
                    setRegiaoSelecionada={setRegiaoSelecionada}
                />


                {/* Exibe a quantidade de estados encontrados após os filtros */}
                <p className="contador">
                    {estadosFiltrados.length} estado(s) encontrado(s)
                </p>


                {/* map() percorre o array estadosFiltrados.
                    Para cada estado, criamos um componente Estado. */}
                <div className="estados">

                    {estadosFiltrados.map((estado) => (

                        <Estado
                            // key identifica cada elemento da lista para o React.
                            // Utilizamos a sigla porque ela é única para cada estado.
                            key={estado.sigla}

                            // Enviamos as informações do estado para o componente Estado.
                            nome={estado.nome}
                            sigla={estado.sigla}
                            capital={estado.capital}
                            regiao={estado.regiao.nome}

                            // Recuperamos a imagem da bandeira correspondente à sigla.
                            bandeira={bandeiras[estado.sigla]}
                        />

                    ))}

                </div>

            </main>


            {/* Rodapé da aplicação */}
            <footer className="rodape">
                <p>Projeto didático — React e consumo de API</p>
            </footer>

        </div>
    );
};

// Exportamos o componente App para utilização no main.jsx.
export default App;
