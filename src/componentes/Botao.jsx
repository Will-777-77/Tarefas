import { SquareCheck, Check, Star } from "lucide-react";
import { Link } from "react-router-dom";

function Botao({ nomeDoBotao, iconeDoBotao, rota }) {
  let icone;
  if (iconeDoBotao == "SquareCheck") {
    icone = <SquareCheck size={20}></SquareCheck>;
  } else if (iconeDoBotao == "Check") {
    icone = <Check size={20}></Check>;
  } else {
    icone = <Star size={20}></Star>;
  }
  return (
    <button className="botao-principal">
      <Link className="linkBotao" to={rota}>
        {icone}
        {nomeDoBotao}
      </Link>
    </button>
  );
}
export default Botao;
