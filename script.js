let input = document.getElementById('taskInput');
let ul = document.getElementById('taskList');

function addTask() {
  let inputValue = input.value.trim();
  
  if (!inputValue) {
    alert('Insira uma tarefa');
    return;
  }

  let novaLi = document.createElement('li');
  let icon = document.createElement('i');

  novaLi.textContent = inputValue;
  icon.setAttribute('class', 'fa-regular fa-trash-can');

  novaLi.appendChild(icon);
  ul.appendChild(novaLi);

  input.focus()

  // remove a tarefa
  icon.addEventListener('click', () => {
    
    novaLi.remove();
  });

  input.value = '';
}
