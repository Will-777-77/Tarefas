import TarefaForm from '../TarefaForm/TarefaForm';
import TarefaList from '../TarefaList/TarefaList';
import './Tarefas.css';
function Tarefas({ filtro }){
    return (
        <div className='nome-tarefas-principal'>
            <TarefaForm/>
            <TarefaList filtro={filtro} />
        </div>
    )
}
export default Tarefas