function addTask() {
  const taskInput = document.getElementById('taskInput');
  const deadlineInput = document.getElementById('deadlineInput');

  const taskText = taskInput.value.trim();
  const deadline = deadlineInput.value;

  if (taskText === '' || deadline === '') {
    alert('Please enter both task and deadline!');
    return;
  }

  const li = document.createElement('li');
  
  const taskContent = document.createElement('span');
  taskContent.innerHTML = `<strong>${taskText}</strong><br><small>Due: ${formatDate(deadline)}</small>`;
  
  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = 'Delete';
  deleteBtn.onclick = () => li.remove();

  li.appendChild(taskContent);
  li.appendChild(deleteBtn);
  document.getElementById('taskList').appendChild(li);

  taskInput.value = '';
  deadlineInput.value = '';
}

function formatDate(datetimeStr) {
  const date = new Date(datetimeStr);
  return date.toLocaleString(); // shows readable date and time
}
