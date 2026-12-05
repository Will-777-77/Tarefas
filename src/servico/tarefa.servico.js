export function pegarTarefas (){
    return JSON.parse(localStorage.getItem('Tarefas:')) || []
}
export function adicionarTarefa (tarefas){
    const tarefasAntigas = pegarTarefas ();
    const tarefasAntigasComAsNovas = [...tarefasAntigas, tarefas]
    const tarefasString = JSON.stringify (tarefasAntigasComAsNovas)
    localStorage.setItem ('Tarefas:', tarefasString);
} 
export function inverterCompleto (identificacao, setTarefas){
    const tarefaAntigas = pegarTarefas ();
    const pegartarefasAntigasComAsInvertidas = tarefaAntigas.map (
        (tarefaDaVez)=>{
            if(tarefaDaVez.identificacao == identificacao){
                tarefaDaVez.completa = !tarefaDaVez.completa;
                return tarefaDaVez;
            }else {
                return tarefaDaVez;
            }
        }
    )
    setTarefas(pegartarefasAntigasComAsInvertidas)
    const tarefasStringAtualizadas = JSON.stringify(pegartarefasAntigasComAsInvertidas)
    localStorage.setItem ("Tarefas:", tarefasStringAtualizadas);
}
export function inverterfavorita (identificacao, setTarefas){
    const tarefasAntigas = pegarTarefas ();
    const tarefasAntigasComAsFavoritasInvertidas = tarefasAntigas.map(
        (tarefaDaVez)=>{
        if (tarefaDaVez.identificacao == identificacao) {
            tarefaDaVez.favorita = !tarefaDaVez.favorita;
            return tarefaDaVez;
        }else {
            return tarefaDaVez;
        }
    })
    setTarefas(tarefasAntigasComAsFavoritasInvertidas);
    const tarefasStringAtualizadas = JSON.stringify (tarefasAntigasComAsFavoritasInvertidas)
    localStorage.setItem("Tarefas:", tarefasStringAtualizadas);
} 
export function deletartarefa(identificacao, setTarefas){
    const tarefasAntigas = pegarTarefas ();
    const todasAsTarefasComUmaDeletada = tarefasAntigas.filter(
        (tarefaDaVez)=>{
            const condicao = (tarefaDaVez.identificacao != identificacao)
            return condicao;
        })
        setTarefas(todasAsTarefasComUmaDeletada)
        const tarefasStringAtualizadas = JSON.stringify(todasAsTarefasComUmaDeletada)
        localStorage.setItem("Tarefas:", tarefasStringAtualizadas);
}