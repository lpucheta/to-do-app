import styles from './ToDo.module.css'
import { useState, useEffect } from 'react';


function ToDo(){


    // Estado para las tareas y LocalStorage
    const [tareas, setTareas] = useState(() => {
        const guardadas = localStorage.getItem('tareas');
        return guardadas ? JSON.parse(guardadas) : [];
    });




// Estado para el input
    const [inputValue, setInputValue] = useState('');


    // Estados para la edicion de tareas
    const [tareaEditandoId, setTareaEditandoId] = useState(null);
    const [textoEditado, setTextoEditado] = useState('');


    // Use Effect para guardar en LocalStorage
    useEffect(() => {
        localStorage.setItem('tareas', JSON.stringify(tareas));
    }, [tareas]);


    function handleSubmit(e){
        e.preventDefault();
        if(inputValue.trim() === '') return;
        

        const nuevaTarea = {
            id: Date.now(),
            texto: inputValue,
            completada: false
        }

        setTareas(prevTareas => [...prevTareas, nuevaTarea]);
        setInputValue('');

    }


    function handleDelete(id){
        setTareas(prevTareas =>
            prevTareas.filter(tarea => tarea.id !== id)
        )
    }


    function guardarEdicion(id){
        setTareas(prev => 
            prev.map(tarea =>
                tarea.id === id 
                ? {...tarea, texto: textoEditado}
                : tarea
        )
    );
        setTareaEditandoId(null);
        setTextoEditado('');
    }



    function toggleCompletada(id){
        setTareas(prev =>
            prev.map(tarea => 
                tarea.id === id
                ? {...tarea, completada: !tarea.completada}
                : tarea
            )
        )
    }











    
    return(
        <div className={styles.wrapper}>
            <div className={styles.container}>
            <div>
                <h1 className={styles.titulo}>Lista de tareas</h1>

                <form className={styles.formulario} onSubmit={handleSubmit}>
                     <input type="text" className={styles.input} placeholder='Agregue una nueva tarea' value={inputValue} onChange={e => setInputValue(e.target.value)} />
                    <button className={styles.botonAñadir}>+</button>
                </form>
               
            </div>
            

        <div className={styles.containerLista}>
            <ul className={styles.lista}>
                {tareas.map(tarea => (
                    <li key={tarea.id} className={styles.item}>
                    <input type="checkbox" checked={tarea.completada} onChange={() => toggleCompletada(tarea.id)}/>
                    {tareaEditandoId === tarea.id ? (
                        <input
                        className={styles.inputEditar}
                            value={textoEditado}
                            onChange={e => setTextoEditado(e.target.value)}
                        />
                    ) : (
                        <span
                        className={`${styles.texto} ${
                        tarea.completada ? styles.completada : ''
                         }`}>
                        {tarea.texto}
                        </span>
                        )}
                     {tareaEditandoId === tarea.id ? (
                        <button onClick={() => guardarEdicion(tarea.id)} className={styles.btnEdit}><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-device-floppy"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M6 4h10l4 4v10a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2v-12a2 2 0 0 1 2 -2" /><path d="M12 14m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" /><path d="M14 4l0 4l-6 0l0 -4" /></svg></button>
                       ) : (
                        <button onClick={() => {
                        setTareaEditandoId(tarea.id)
                        setTextoEditado(tarea.texto)
                    }} className={styles.btnEdit}><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-edit-circle"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M12 15l8.385 -8.415a2.1 2.1 0 0 0 -2.97 -2.97l-8.415 8.385v3h3z" /><path d="M16 5l3 3" /><path d="M9 7.07a7 7 0 0 0 1 13.93a7 7 0 0 0 6.929 -6" /></svg></button> 
                       )}

     
                    <button onClick={() => handleDelete(tarea.id)} className={styles.btnDelete}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-trash"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M4 7l16 0" /><path d="M10 11l0 6" /><path d="M14 11l0 6" /><path d="M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2 -2l1 -12" /><path d="M9 7v-3a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v3" /></svg>
                    </button>
                </li>
                ))}
            </ul>
        </div>
            

        </div>
        </div>
        
    )
}

export default ToDo;