import "./Sidebar.css";
import Botao from "../botao";
function Sidebar() {
    return (
        <nav className="conteudoBotao">
            <Botao nomeDoBotao="Todas" iconeDoBotao="SquareCheck" rota="/" />
            <Botao nomeDoBotao="Completas" iconeDoBotao="Check" rota="/completas" />
            <Botao nomeDoBotao="Favoritas" iconeDoBotao="Star" rota="/favoritas" />
        </nav>
    );
}

export default Sidebar;
