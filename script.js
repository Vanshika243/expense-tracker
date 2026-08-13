
// Get HTML elements

const amountInput = document.getElementById("amount");

const descriptionInput =
    document.getElementById("description");

const categoryInput =
    document.getElementById("category");

const addExpenseBtn =
    document.getElementById("addExpenseBtn");

const cancelEditBtn =
    document.getElementById("cancelEditBtn");

const expenseList =
    document.getElementById("expenseList");


// Expenses Array
let expenses = [];


// Store the ID of the expense
// currently being edited
let editingExpenseId = null;

// Load expenses from LocalStorage
const storedExpenses =
    localStorage.getItem("expenses");

if (storedExpenses) {

    expenses = JSON.parse(storedExpenses);

    displayExpenses();
}



// Add / Update Expense
addExpenseBtn.addEventListener(
    "click",
    function () {

        const amount = amountInput.value.trim();

        const description =
            descriptionInput.value.trim();

        const category =
            categoryInput.value;



        // Validation
        if (amount === "") {

            alert("Please enter expense amount.");

            return;
        }


        if (description === "") {

            alert("Please enter description.");

            return;
        }


        if (Number(amount) <= 0) {

            alert("Amount must be greater than 0.");

            return;
        }



        // EDIT EXPENSE
        if (editingExpenseId !== null) {

            const expense =
                expenses.find(function (expense) {

                    return expense.id === editingExpenseId;

                });


            if (expense) {

                expense.amount = Number(amount);

                expense.description = description;

                expense.category = category;

            }


            // Save updated array
            saveExpenses();


            // Reset form
            resetForm();


            // Display updated expenses
            displayExpenses();


            return;
        }



        // ADD NEW EXPENSE
        const expense = {

            id: Date.now(),

            amount: Number(amount),

            description: description,

            category: category

        };


        // Add expense to array
        expenses.push(expense);


        // Save to LocalStorage
        saveExpenses();


        // Display expenses
        displayExpenses();


        // Clear inputs
        resetForm();

    }
);



// Display Expenses
function displayExpenses() {

    // Clear existing list
    expenseList.innerHTML = "";


    // If there are no expenses
    if (expenses.length === 0) {

        expenseList.innerHTML = `
            <div class="alert alert-info">
                No expenses added yet.
            </div>
        `;

        return;
    }


    // Loop through expenses
    expenses.forEach(function (expense) {

        // Create list item
        const expenseItem =
            document.createElement("div");


        expenseItem.className =
            "list-group-item d-flex justify-content-between align-items-center";


        // Create expense information
        expenseItem.innerHTML = `

            <div>

                <h5 class="mb-1">
                    ₹${expense.amount}
                </h5>

                <p class="mb-0">
                    ${expense.description}
                </p>

                <span class="badge bg-secondary">
                    ${expense.category}
                </span>

            </div>


            <div>

                <button
                    class="btn btn-warning btn-sm me-2"
                    onclick="editExpense(${expense.id})"
                >
                    Edit Expense
                </button>


                <button
                    class="btn btn-danger btn-sm"
                    onclick="deleteExpense(${expense.id})"
                >
                    Delete Expense
                </button>

            </div>

        `;


        // Add item to list
        expenseList.appendChild(expenseItem);

    });

}



// Delete Expense
function deleteExpense(id) {

    // Ask for confirmation
    const confirmDelete =
        confirm("Are you sure you want to delete this expense?");


    if (!confirmDelete) {

        return;

    }


    // Remove expense from array
    expenses = expenses.filter(
        function (expense) {

            return expense.id !== id;

        }
    );


    // Save updated array
    saveExpenses();


    // Display updated list
    displayExpenses();

}



// Edit Expense
function editExpense(id) {

    // Find expense
    const expense =
        expenses.find(function (expense) {

            return expense.id === id;

        });


    if (!expense) {

        return;

    }


    // Put existing values into inputs

    amountInput.value =
        expense.amount;

    descriptionInput.value =
        expense.description;

    categoryInput.value =
        expense.category;


    // Store ID of expense being edited

    editingExpenseId = id;


    // Change button text

    addExpenseBtn.textContent =
        "Update Expense";


    // Show cancel button

    cancelEditBtn.classList.remove("d-none");


    // Scroll to form

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}



// Cancel Edit


cancelEditBtn.addEventListener(
    "click",
    function () {

        resetForm();

    }
);



// Reset Form


function resetForm() {

    amountInput.value = "";

    descriptionInput.value = "";

    categoryInput.value = "Food";


    // Exit edit mode

    editingExpenseId = null;


    // Change button back

    addExpenseBtn.textContent =
        "Add Expense";


    // Hide cancel button

    cancelEditBtn.classList.add("d-none");

}


// Save Expenses to LocalStorage
function saveExpenses() {

    localStorage.setItem(
        "expenses",
        JSON.stringify(expenses)
    );

}