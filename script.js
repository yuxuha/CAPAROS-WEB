 //LOGIN
 $(document).ready(function() {
   
    $('#submit').click(function() {
        let email = $('.input-field[type="email"]').val();
        let password = $('.input-field[type="password"]').val();

        if (email === "" || password === "") {
            Swal.fire({
                title: 'ERROR',
                text: 'Please fill up the blank!',
                icon: 'error',
                confirmButtonText: 'RETRY'
            });
        }
        
        else {
            console.log("Email:", email);
            console.log("Password:", password);
            
            Swal.fire({
                text: 'WELCOME TO PROJECTBLINGG!',
                icon: 'success',
                confirmButtonText: 'PROCEED'

                
            });
        }
    });
});


//FORM
$(document).ready(function () {

    let personDataStack = [];
    let editIndex = -1;

    $('#saveBtn').on('click', function () {

        const entry = {
            first: $('#fName').val().trim(),
            middle: $('#mName').val().trim(),
            last: $('#lName').val().trim(),
            Address: $('#Address').val().trim(),
            email: $('#email').val().trim()
        };

        if (!entry.first || !entry.last || !entry.Address || !entry.email) {
            Swal.fire({
                icon: 'warning',
                title: 'Missing Information',
                text: 'Please fill in all required fields (Middle name is optional).',
                confirmButtonColor: 'rgb(199, 6, 6)'
            });
            return;
        }

        if (editIndex === -1) {
            personDataStack.push(entry);
            Swal.fire('Saved Successfully!', '', 'success');
        } else {
            personDataStack[editIndex] = entry;
            editIndex = -1;
            Swal.fire('Updated Successfully!', '', 'success');
        }

        renderTable();
        clearForm();
    });

    function renderTable() {

        const tableBody = $('#tableBody');
        tableBody.html("");

        for (let i = personDataStack.length - 1; i >= 0; i--) {

            const p = personDataStack[i];

            let row = `
                <tr>
                    <td>${p.first}</td>
                    <td>${p.middle}</td>
                    <td>${p.last}</td>
                    <td>${p.Address}</td>
                    <td>${p.email}</td>
                    <td>
                        <button class="edit-row" data-index="${i}">Edit</button>
                        <button class="delete-row" data-index="${i}">Delete</button>
                    </td>
                </tr>
            `;

            tableBody.append(row);
        }
    }

    function clearForm() {
        $('#fName, #mName, #lName, #Address, #email').val('');
    }

    // DELETE
    $(document).on('click', '.delete-row', function () {

        const index = $(this).data('index');

        Swal.fire({
            title: 'Are you sure?',
            text: "This user will be removed.",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#d33'
        }).then((result) => {

            if (result.isConfirmed) {
                personDataStack.splice(index, 1);
                renderTable();
                Swal.fire('Deleted!', '', 'success');
            }
        });
    });

    // EDIT
    $(document).on('click', '.edit-row', function () {

        const index = $(this).data('index');
        const data = personDataStack[index];

        $('#fName').val(data.first);
        $('#mName').val(data.middle);
        $('#lName').val(data.last);
        $('#Address').val(data.Address);
        $('#email').val(data.email);

        editIndex = index;

        Swal.fire('Editing Mode', 'You can now update this record.', 'info');
    });

});