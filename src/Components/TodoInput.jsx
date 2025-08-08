import {useState} from 'react';

function TodoInput({addTodo}){
    const [input, setInput] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        
        if(input.trim()){
            addTodo(input)
            setInput('')
        }
    };

    return(
        <form onSubmit={handleSubmit} className='todo-input'>
            <input type='text' placeholder='Enter task' value={input} onChange={(e) => setInput(e.target.value)}/>
            <button type='submit'>Add</button>
        </form>
    )

}

export default TodoInput;