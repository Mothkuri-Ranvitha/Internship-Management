// DOM Elements
const internshipForm = document.getElementById('internshipForm');
const internshipTableBody = document.getElementById('internshipTableBody');
const submitBtn = document.getElementById('submitBtn');
const updateBtn = document.getElementById('updateBtn');
const cancelBtn = document.getElementById('cancelBtn');
const exportBtn = document.getElementById('exportBtn');
const toggleFormBtn = document.getElementById('toggleFormBtn');

// Global variables
let internships = [];
let currentInternshipId = null;

// Fetch all internships
async function fetchInternships() {
    try {
        const response = await fetch(`${API_URL}/api/internships`);
        internships = await response.json();
        renderInternshipTable();
    } catch (error) {
        console.error('Error fetching internships:', error);
        alert('Failed to load internship data. Please check if the backend server is running.');
    }
}

// Render internship table
function renderInternshipTable() {
    internshipTableBody.innerHTML = '';
    
    if (internships.length === 0) {
        const row = document.createElement('tr');
        row.innerHTML = '<td colspan="7" style="text-align: center;">No internship records found</td>';
        internshipTableBody.appendChild(row);
        return;
    }
    
    internships.forEach(internship => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${internship.studentName}</td>
            <td>${internship.rollNumber}</td>
            <td>${internship.department}</td>
            <td>${internship.companyName}</td>
            <td>${internship.duration} ${internship.duration === 1 ? 'month' : 'months'}</td>
            <td>₹${internship.stipend}</td>
            <td>
                <div class="action-buttons">
                    <button class="edit-btn" data-id="${internship._id}">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="delete-btn" data-id="${internship._id}">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </td>
        `;
        internshipTableBody.appendChild(row);
    });
    
    // Add event listeners to edit and delete buttons
    document.querySelectorAll('.edit-btn').forEach(btn => {
        btn.addEventListener('click', handleEdit);
    });
    
    document.querySelectorAll('.delete-btn').forEach(btn => {
        btn.addEventListener('click', handleDelete);
    });
}

// Handle form submission
async function handleFormSubmit(event) {
    event.preventDefault();
    
    const formData = new FormData(internshipForm);
    const internshipData = Object.fromEntries(formData.entries());
    
    try {
        const response = await fetch(`${API_URL}/api/internships`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(internshipData)
        });
        
        if (!response.ok) {
            throw new Error('Failed to add internship');
        }
        
        const newInternship = await response.json();
        internships.push(newInternship);
        renderInternshipTable();
        internshipForm.reset();
        alert('Internship record added successfully!');
    } catch (error) {
        console.error('Error adding internship:', error);
        alert('Failed to add internship record');
    }
}

// Handle edit button click
function handleEdit(event) {
    const id = event.currentTarget.dataset.id;
    const internship = internships.find(item => item._id === id);
    
    if (!internship) return;
    
    // Fill form with internship data
    Object.entries(internship).forEach(([key, value]) => {
        const input = document.getElementById(key);
        if (input) {
            if (key === 'startDate' || key === 'endDate') {
                // Format date for input field (YYYY-MM-DD)
                const date = new Date(value);
                const formattedDate = date.toISOString().split('T')[0];
                input.value = formattedDate;
            } else {
                input.value = value;
            }
        }
    });
    
    // Show update button and hide submit button
    submitBtn.style.display = 'none';
    updateBtn.style.display = 'inline-block';
    
    // Store current internship ID
    currentInternshipId = id;
    
    // Scroll to form
    document.querySelector('.form-container').scrollIntoView({ behavior: 'smooth' });
}

// Handle update button click
async function handleUpdate() {
    if (!currentInternshipId) return;
    
    const formData = new FormData(internshipForm);
    const internshipData = Object.fromEntries(formData.entries());
    
    try {
        const response = await fetch(`${API_URL}/api/internships/${currentInternshipId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(internshipData)
        });
        
        if (!response.ok) {
            throw new Error('Failed to update internship');
        }
        
        const updatedInternship = await response.json();
        const index = internships.findIndex(item => item._id === currentInternshipId);
        
        if (index !== -1) {
            internships[index] = updatedInternship;
        }
        
        renderInternshipTable();
        resetForm();
        alert('Internship record updated successfully!');
    } catch (error) {
        console.error('Error updating internship:', error);
        alert('Failed to update internship record');
    }
}

// Handle delete button click
async function handleDelete(event) {
    if (!confirm('Are you sure you want to delete this internship record?')) {
        return;
    }
    
    const id = event.currentTarget.dataset.id;
    
    try {
        const response = await fetch(`${API_URL}/api/internships/${id}`, {
            method: 'DELETE'
        });
        
        if (!response.ok) {
            throw new Error('Failed to delete internship');
        }
        
        internships = internships.filter(item => item._id !== id);
        renderInternshipTable();
        alert('Internship record deleted successfully!');
    } catch (error) {
        console.error('Error deleting internship:', error);
        alert('Failed to delete internship record');
    }
}

// Reset form and buttons
function resetForm() {
    internshipForm.reset();
    submitBtn.style.display = 'inline-block';
    updateBtn.style.display = 'none';
    currentInternshipId = null;
}

// Handle export to Excel
function handleExport() {
    if (internships.length === 0) {
        alert('No internship records to export');
        return;
    }
    
    window.location.href = `${API_URL}/api/export`;
}

// Calculate duration automatically when dates change
const startDateInput = document.getElementById('startDate');
const endDateInput = document.getElementById('endDate');
const durationInput = document.getElementById('duration');

function calculateDuration() {
    if (startDateInput.value && endDateInput.value) {
        const startDate = new Date(startDateInput.value);
        const endDate = new Date(endDateInput.value);
        
        if (endDate < startDate) {
            alert('End date cannot be before start date');
            endDateInput.value = '';
            return;
        }
        
        const diffTime = Math.abs(endDate - startDate);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        
        // Calculate months (approximately)
        const diffMonths = Math.ceil(diffDays / 30);
        
        // Store as numeric value (months)
        durationInput.value = diffMonths;
    }
}

startDateInput.addEventListener('change', calculateDuration);
endDateInput.addEventListener('change', calculateDuration);

// Form validation
function validateForm() {
    const form = document.getElementById('internshipForm');
    const inputs = form.querySelectorAll('input, select');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!validateInput(input)) {
            isValid = false;
        }
    });
    
    return isValid;
}

// Validate individual input
function validateInput(input) {
    // Reset previous error messages
    const errorSpan = input.nextElementSibling;
    if (errorSpan && errorSpan.classList.contains('error-message')) {
        errorSpan.textContent = '';
    }
    
    if (input.hasAttribute('required') && !input.value.trim()) {
        if (errorSpan) errorSpan.textContent = 'This field is required';
        input.classList.add('invalid');
        return false;
    } else if (input.pattern && !new RegExp(input.pattern).test(input.value) && input.value.trim()) {
        if (errorSpan) errorSpan.textContent = input.title || 'Invalid format';
        input.classList.add('invalid');
        return false;
    } else {
        input.classList.remove('invalid');
        return true;
    }
}

// Toggle form visibility
function toggleForm() {
    const formContainer = document.querySelector('.form-container');
    formContainer.classList.toggle('hidden');
    
    if (formContainer.classList.contains('hidden')) {
        toggleFormBtn.textContent = 'Add New Internship';
    } else {
        toggleFormBtn.textContent = 'Hide Form';
        document.querySelector('#studentName').focus();
    }
}

// Event listeners
document.addEventListener('DOMContentLoaded', () => {
    fetchInternships();
    
    // Add form validation before submission
    internshipForm.addEventListener('submit', (event) => {
        if (!validateForm()) {
            event.preventDefault();
            return false;
        }
        handleFormSubmit(event);
    });
    
    updateBtn.addEventListener('click', () => {
        if (!validateForm()) return false;
        handleUpdate();
    });
    
    cancelBtn.addEventListener('click', resetForm);
    exportBtn.addEventListener('click', handleExport);
    toggleFormBtn.addEventListener('click', toggleForm);
    
    // Calculate duration when start or end date changes
    document.getElementById('startDate').addEventListener('change', calculateDuration);
    document.getElementById('endDate').addEventListener('change', calculateDuration);
    
    // Add input event listeners for real-time validation
    const inputs = internshipForm.querySelectorAll('input, select');
    inputs.forEach(input => {
        input.addEventListener('input', function() {
            if (this.classList.contains('invalid')) {
                validateInput(this);
            }
        });
        
        input.addEventListener('blur', function() {
            validateInput(this);
        });
    });
});