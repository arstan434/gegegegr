const AllInf = {
    store: [],
    add: function(name, job, num) {
        return {
            name: name,
            job: job,
            num: num
        };
    }
};

const nameInput = document.getElementById('name');
const jobInput = document.getElementById('job');
const numInput = document.getElementById('num');
const addBtn = document.getElementById('addBtn');
const clearBtn = document.getElementById('clearBtn');
const usersContainer = document.getElementById('usersContainer');

nameInput.addEventListener('input', () => {
    nameInput.value = nameInput.value.replace(/[^A-Za-zА-Яа-яЁё\s]/g, '');
});

numInput.addEventListener('input', () => {
    numInput.value = numInput.value.replace(/[^\d]/g, '');
});

function renderUsers() {
    usersContainer.innerHTML = '';
    AllInf.store.forEach((user, index) => {
        const userDiv = document.createElement('div');
        userDiv.classList.add('user-item'); 
        userDiv.innerText = `${index + 1}. ${user.num} ${user.name} ${user.job}`;
        usersContainer.appendChild(userDiv);
    });
}

addBtn.addEventListener('click', () => {
    if (nameInput.value.trim() === '' || numInput.value.trim() === '') {
        alert('Поля Name и Num не должны быть пустыми!');
        return;
    }
    
    const newUser = AllInf.add(
        nameInput.value.trim(), 
        jobInput.value.trim(), 
        numInput.value.trim()
    );
    
    AllInf.store.push(newUser);
    console.log(AllInf.store);
    renderUsers();

    nameInput.value = '';
    jobInput.value = '';
    numInput.value = '';
});

clearBtn.addEventListener('click', () => {
    nameInput.value = '';
    jobInput.value = '';
    numInput.value = '';
    
    AllInf.store = [];
    renderUsers();
    
    console.clear();
    console.log("Фирдавсджон:", AllInf.store);
});