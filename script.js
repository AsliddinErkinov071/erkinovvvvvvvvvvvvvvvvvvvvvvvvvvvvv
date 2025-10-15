    function addUser() {
      const input = document.getElementById('username');
      const name = input.value.trim();
      if (name === '') return alert('Ism kiriting!');

      const table = document.getElementById('userTable');
      const row = document.createElement('tr');

      const nameCell = document.createElement('td');
      nameCell.textContent = name;

      const actionCell = document.createElement('td');
      const editBtn = document.createElement('button');
      const delBtn = document.createElement('button');

      editBtn.textContent = 'Edit';
      editBtn.className = 'btn btn-warning btn-sm me-2';
      editBtn.onclick = () => editUser(row, nameCell, actionCell);

      delBtn.textContent = 'Delete';
      delBtn.className = 'btn btn-danger btn-sm';
      delBtn.onclick = () => row.remove();

      actionCell.appendChild(editBtn);
      actionCell.appendChild(delBtn);

      row.appendChild(nameCell);
      row.appendChild(actionCell);
      table.appendChild(row);

      input.value = '';
    }

    function editUser(row, nameCell, actionCell) {
      const oldName = nameCell.textContent;

     
      const input = document.createElement('input');
      input.type = 'text';
      input.className = 'form-control';
      input.value = oldName;

    
      const confirmBtn = document.createElement('button');
      confirmBtn.textContent = 'Confirm';
      confirmBtn.className = 'btn btn-success btn-sm me-2';

      const cancelBtn = document.createElement('button');
      cancelBtn.textContent = 'Cancel';
      cancelBtn.className = 'btn btn-secondary btn-sm';

    
      nameCell.textContent = '';
      nameCell.appendChild(input);

    
      actionCell.innerHTML = '';
      actionCell.appendChild(confirmBtn);
      actionCell.appendChild(cancelBtn);


      confirmBtn.onclick = () => {
        const newName = input.value.trim();
        if (newName === '') return alert('Ism bo‘sh bo‘lmasin!');
        nameCell.textContent = newName;
        resetButtons(actionCell, row, nameCell);
      };


      cancelBtn.onclick = () => {
        nameCell.textContent = oldName;
        resetButtons(actionCell, row, nameCell);
      };
    }


    function resetButtons(actionCell, row, nameCell) {
      actionCell.innerHTML = '';

      const editBtn = document.createElement('button');
      editBtn.textContent = 'Edit';
      editBtn.className = 'btn btn-warning btn-sm me-2';
      editBtn.onclick = () => editUser(row, nameCell, actionCell);

      const delBtn = document.createElement('button');
      delBtn.textContent = 'Delete';
      delBtn.className = 'btn btn-danger btn-sm';
      delBtn.onclick = () => row.remove();

      actionCell.appendChild(editBtn);
      actionCell.appendChild(delBtn);
    }