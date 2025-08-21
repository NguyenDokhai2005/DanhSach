const dataList = [
    {
        name: 'Nguyễn Văn A',
        age : 25,
    },
    {
        name: 'Trần Thị B',
        age : 30,
    },
    { 
        name: 'Lê Văn C',
        age : 28,
    },
]
function printList() {
    const dataListElement = document.getElementById('data-list');
    if (!dataListElement) {
        console.error('Element with id "dataList" not found.');
        return;
    }
    dataListElement.innerHTML = ''; // Clear existing content
    for (let i = 0; i < dataList.length; i++) {
        const item = dataList[i];
        const row = document.createElement('tr');
        row.innerHTML = `
        <td>${i + 1}</td>
        <td>${item.name}</td>
        <td>${item.age}</td>
        <td><button class="btn-remove">Xóa</button></td>
        `;
        dataListElement.appendChild(row);
    }

    const removeButtons = document.querySelectorAll('.btn-remove');
    removeButtons.forEach((button, index) => {
        button.addEventListener('click', () => {
            dataList.splice(index, 1); // Remove item from dataList
            printList(); // Reprint the list
        });
    });
}

const btnPrint = document.getElementById('print-list');
const container = document.getElementsByClassName('container')[0];

btnPrint.addEventListener('click', () => {
    //check if the table already exists
    if (document.getElementById('data-table')) {
        console.error('Table with id "data-list" already exists.');
        return;
    }

    const tableElement = document.createElement('table');
    tableElement.id = 'data-table';
    tableElement.innerHTML = `
        <thead>
                <tr>
                    <th>ID</th>
                    <th>Tên</th>
                    <th>Tuổi</th>
                    <th>Hành Động</th>
                </tr>
            </thead>
            <tbody id="data-list">
                <!-- Dữ liệu sẽ được thêm vào đây -->
            </tbody>
    `;
    container.appendChild(tableElement);
    if (!dataList || dataList.length === 0) {
        console.error('Data list is empty or not defined.');
        return;
    } else {
        printList(); // Call the function to print the list
    }
});



const btnAdd = document.getElementById('add-item');
btnAdd.addEventListener('click', () => {
    // Check if the form already exists
    if (document.querySelector('.add-form')) {
        console.error('Form already exists.');
        return;
    }
    
    const addform = document.createElement('form');
    addform.class = 'add-form';
    addform.innerHTML = `
        <input type="text" id="name" placeholder="Nhập tên" required>
        <input type="number" id="age" placeholder="Nhập tuổi" required>
        <button type="submit" id = "add" >Thêm</button>
    `;
    container.appendChild(addform);

    const addButton = document.getElementById('add');
addButton.addEventListener('click', (event) => {
    event.preventDefault(); // Prevent form submission
    const nameInput = document.getElementById('name').value;
    const ageInput = document.getElementById('age').value;
    if (!nameInput || !ageInput) {
        console.error('Name and age inputs cannot be empty.');
        return;
    } else {
        const newItem = {
            name: nameInput,
            age: parseInt(ageInput, 10),
        };
        dataList.push(newItem);
    }
    printList(); // Reprint the list with the new item
    addform.remove(); // Remove the form after adding
    console.log('Item added successfully:', newItem);
});

});

const btnremoveTable = document.getElementById('remove-table');

btnremoveTable.addEventListener('click', () => {
    const dataListElement = document.getElementById('data-table');
    if (!dataListElement) {
        console.error('Element with id "data-list" not found.');
        return;
    } else {
        dataListElement.remove(); // Remove the table
        const addform = document.querySelector('.add-form');
        if (addform){
            addform.remove(); // Remove the form if it exists
        }
        console.log('Table removed successfully.');
    }
});

