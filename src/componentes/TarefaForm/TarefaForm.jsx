import { useState } from "react";
import "./TarefaForm.css"
import * as tarefaServico from "../../servico/tarefa.servico"
function TarefaForm (){
    const [NomeTarefas, setNomeTarefas] = useState ('');
    
    return(
        <form onSubmit={
            ()=> {tarefaServico.adicionarTarefa(NomeTarefas)}
        } className="tarefas-input-btn">
            <input onChange={
                (evento) => {setNomeTarefas(evento.target.value)}
            } placeholder="Ex: Adicione Tarefas"/> 
            <button className="botao-add-tarefas">Adicionar Tarefas</button>
        </form>
    )

}
export default TarefaForm;