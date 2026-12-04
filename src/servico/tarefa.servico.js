export function pegarTarefas (){
    return JSON.parse(localStorage.getItem('Tarefas:')) || []
}
export function adicionarTarefa (tarefas){
    const tarefasAntigas = pegarTarefas ();
    const tarefasAntigasComAsNovas = [...tarefasAntigas, tarefas]
    const tarefasString = JSON.stringify (tarefasAntigasComAsNovas)
    localStorage.setItem ('Tarefas:', tarefasString);
} 