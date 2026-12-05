import { Circle, Trash, Star, CircleCheckBig} from "lucide-react";
import "./TarefaList.css";
import { useEffect, useState } from "react";
import * as tarefaServico from "../../servico/tarefa.servico";
function TarefaList({ filtro }) {
  const [tarefa, setTarefa] = useState([]);

  useEffect(() => {
    setTarefa(tarefaServico.pegarTarefas());
  }, []);

  const tarefasFiltradas = tarefa.filter((tarefaDaVez) => {
    if (filtro === "completas") {
      return tarefaDaVez.completa === true;
    }
    if (filtro === "favoritas") {
      return tarefaDaVez.favorita === true;
    }
    return true;
  });

  return (
    <ul className="lista-estudos">
      {tarefasFiltradas.map((tarefaDaVez) => {
        return (
          <li key={tarefaDaVez.identificacao} className="lista-tarefas">
            <section
              onClick={() => {
                tarefaServico.inverterCompleto(tarefaDaVez.identificacao, setTarefa);
              }}
              className="texto-tarefas">
                {
                  tarefaDaVez.completa == true ?
                  <CircleCheckBig />
                  :
                  <Circle/>
                }
              <span>{tarefaDaVez.titulo}</span>
            </section>
            <section className="acoes-tarefas">
              <div onClick={
                ()=>{tarefaServico.inverterfavorita (tarefaDaVez.identificacao,setTarefa)}
              }>
                {
                  tarefaDaVez.favorita == true ?
                  <Star fill= "var(--cor-4)" color="var(--cor-4)" />
                  :
                  <Star/>
                }
              </div>
              <div onClick = {
              ()=>{
                tarefaServico.deletartarefa(tarefaDaVez.identificacao, setTarefa);
              }}>
                <Trash />
              </div>
            </section>
          </li>
        );
      })}
    </ul>
  );
}
export default TarefaList;
