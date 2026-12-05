import { useState } from "react";
import "./TarefaForm.css"
import * as tarefaServico from "../../servico/tarefa.servico"
function TarefaForm (){
    const [tarefa, setTarefa] = useState ({
        tiutlo:'',
        completa: false,
        favorita: false,
        identificacao: crypto.randomUUID()
    });
    
    return(
        <form onSubmit={
            ()=> {tarefaServico.adicionarTarefa(tarefa)}
        } className="tarefas-input-btn">
            <input onChange={
                //resumindo: estamos mudando apenas o titulo da tarefa. Resto continua igual.
                (evento) => {setTarefa({...tarefa, titulo: evento.target.value})}
            } placeholder="Ex: Adicione Tarefas"/> 
            <button className="botao-add-tarefas">Adicionar Tarefas</button>
        </form>
    )

}
export default TarefaForm;