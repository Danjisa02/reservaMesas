const availableTables = [

{number: 1, reserved: false},
{number: 2, reserved: false},
{number: 3, reserved: false},
{number: 4, reserved: false},
{number: 5, reserved: false},
{number: 6, reserved: false},
{number: 7, reserved: false},
{number: 8, reserved: false},
{number: 9, reserved: false},
{number: 10, reserved: false},
{number: 11, reserved: false},
{number: 12, reserved: false},

];

const occupiedTables =[];

document.addEventListener('DOMContentLoaded', () =>{
    renderTables();
    document.getElementById('reserveButton').addEventListener('click', reserveTable);
    document.getElementById('reportButton').addEventListener('click', generateReport);

});

function renderTables(){
    const availableTablesDiv = document.getElementById('availableTables');
    const occupiedTablesDiv = document.getElementById('occupiedTables');

    availableTablesDiv.innerHTML = '';
    occupiedTablesDiv.innerHTML = '';

    availableTables.forEach(table =>{
        const tableDiv = document.createElement('div');
        tableDiv.className = 'table';
        tableDiv.innerHTML = `<img src = "mesa.jpg" alt = "Mesa ${table.number}"> <div class = "table-name">Mesa ${table.number}</div>`;

        if(!table.reserved){
            const reserveButton = document.createElement('button');
            reserveButton.className = 'button';
            reserveButton.textContent = 'Reservar';
            reserveButton.onclick = () => reserveTableByNumber(table.number);
            tableDiv.appendChild(reserveButton);
        }
        availableTablesDiv.appendChild(tableDiv);
    });
    
    occupiedTables.forEach(table => {
        const tableDiv = document.createElement('div');
        tableDiv.className = 'table';
        tableDiv.innerHTML = `<img src = "mesa.jpg" alt = "Mesa ${table.number}"> <div class = "table-name">Mesa ${table.number}</div>`;
        const releaseButton = document.createElement('button');
        releaseButton.className = 'button';
        releaseButton.textContent = 'Liberar';
        releaseButton.onclick = () => releaseTable(table.number);
        tableDiv.appendChild(releaseButton);
        occupiedTablesDiv.appendChild(tableDiv);
    });
};

function reserveTable(){
    const customerName = document.getElementById('customerName').value.trim();
    const tableNumber = parseInt(document.getElementById('tableNumber').value);
    const reserveTime = document.getElementById('reserveTime').value;
    
    if(!customerName || isNaN(tableNumber) || tableNumber < 1 || tableNumber > availableTables.length){
        alert('Por favor ingresa un nombre válido y un número de mesas. ');
        return
    };
    if(!reserveTime){
        alert('Por favor selecciona una fecha y hora de reserva.');
        return;
    }

    const table = availableTables.find(t => t.number === tableNumber);
    if(table){
        if (isAlreadyReserved(table.number, reserveTime)){
            alert('Esa mesa ya está reservada en esa fecha y hora.');
            return;
        }

        occupiedTables.push({ number: table.number, customer: customerName, reserveTime});
        renderTables();
        document.getElementById('customerName').value = '';
        document.getElementById('tableNumber').value = '';
    }else{
        alert('La mesa ya está reservada o no existe.');
    };
};

function reserveTableByNumber(tableNumber){
    const customerName = document.getElementById('customerName').value.trim();
     const reserveTime = document.getElementById('reserveTime').value;


    if(!customerName){
        alert('Por favor, ingresa un nombre válido.');
        return;
    }
    if(!reserveTime){
        alert('Por favor selecciona una fecha y hora de reserva.');
        return;
    }

    const table = availableTables.find(t => t.number === tableNumber);
    if(table){
        if (isAlreadyReserved(table.number, reserveTime)){
            alert('Esa mesa ya está reservada en esa fecha y hora.');
            return;
        }

        occupiedTables.push({ number: table.number, customer: customerName, reserveTime});
        renderTables();
        document.getElementById('customerName').value = '';
    }else{
        alert('La mesa ya está reservada o no existe.')
    }
}

function releaseTable(tableNumber){
    const index = occupiedTables.findIndex(t => t.number === tableNumber);
    if(index !== -1){
        const table = occupiedTables[index];
        availableTables.find(t => t.number === table.number).reserved = false;
        occupiedTables.splice(index, 1);
        renderTables();
    }
}

function generateReport(){
    const reportOutput = document.getElementById('reportOutput');
    reportOutput.textContent = 'Reporte de Reservas Actuales:\n\n';

    occupiedTables.forEach(table => {
        reportOutput.textContent += `Mesa ${table.number} - Reservada por: ${table.customer} - en la fecha: ${table.reserveTime} \n`;
    });

    if(occupiedTables.length === 0){
        reportOutput.textContent += 'No hay reservas actuales.'
    }
}

function isAlreadyReserved(tableNumber, reserveTime){
    return occupiedTables.some(t => t.number === tableNumber && t.reserveTime === reserveTime);
}


renderTables();