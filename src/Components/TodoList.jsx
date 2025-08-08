import React, {useState} from 'react';
import TodoItem from './TodoItem';

function TodoList({todos, deleteTodo, toggleComplete, editTodo}){
    const [isEditing, setIsEditing] = useState(null);
    const [editText, setEditText] = useState('');

    const handleEdit = (id, text) => {
        setIsEditing(id);
        setEditText(text);
    };

    const handleSave = (id) => {
        editTodo(id,editText);
        setIsEditing(null);
        setEditText('');
    }

//     return(
//         <ul className="todo-list">

//             {todos.map((todo) => (
//                 <TodoItem 
//                 key={todo.id}
//                 todo={todo}
//                 deleteTodo={deleteTodo}
//                 toggleComplete={toggleComplete}
//                 />
//             ))}
//         </ul>
//     );
// }

return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <li key={todo.id} className={`todo-item ${todo.completed ? "completed" : ""}`}>
          {isEditing === todo.id ? (
            <>
              <input
                type="text"
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
              />
              <button onClick={() => handleSave(todo.id)}>Save</button>
              <button onClick={() => setIsEditing(null)}>Cancel</button>
            </>
          ) : (
            <>
              <span onClick={() => toggleComplete(todo.id)}>{todo.text}</span>
              <div>
                <button onClick={() => handleEdit(todo.id, todo.text)}>Edit</button>
                <button onClick={() => deleteTodo(todo.id)}>Delete</button>
              </div>
            </>
          )}
        </li>
      ))}
    </ul>
  );
}

export default TodoList;