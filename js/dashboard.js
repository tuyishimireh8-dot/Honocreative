// Dashboard JavaScript
const API_URL = 'http://localhost:5000/api';
let adminToken = null;
let currentEditingImageId = null;

// Initialize dashboard on page load
document.addEventListener('DOMContentLoaded', function() {
    adminToken = localStorage.getItem('adminToken');
    
    // Redirect to login if not authenticated
    if (!adminToken) {
        window.location.href = 'admin-login.html';
        return;
    }

    // Display admin info
    const adminEmail = localStorage.getItem('adminEmail') || 'Admin';
    document.getElementById('adminInfo').textContent = `Logged in as: ${adminEmail}`;

    // Load initial data
    loadDashboardStats();
    loadBookings();
    loadGallery();

    // Setup form listeners
    setupFormListeners();
});

// Show/Hide sections
function showSection(sectionId) {
    // Hide all sections
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });

    // Remove active class from all menu links
    document.querySelectorAll('.menu-link').forEach(link => {
        link.classList.remove('active');
    });

    // Show selected section
    document.getElementById(sectionId).classList.add('active');

    // Add active class to clicked menu link
    event.target.closest('a').classList.add('active');

    // Reload data for specific sections
    if (sectionId === 'bookings') {
        loadBookings();
    } else if (sectionId === 'gallery') {
        loadGallery();
    } else if (sectionId === 'dashboard') {
        loadDashboardStats();
    }
}

// Load dashboard statistics
async function loadDashboardStats() {
    try {
        const response = await fetch(`${API_URL}/admin/stats`, {
            headers: { 'Authorization': `Bearer ${adminToken}` }
        });

        if (!response.ok) {
            if (response.status === 401) {
                logout();
                return;
            }
            throw new Error('Failed to load statistics');
        }

        const data = await response.json();
        if (data.success) {
            document.getElementById('totalBookings').textContent = data.totalBookings || 0;
            document.getElementById('pendingBookings').textContent = data.pendingBookings || 0;
            document.getElementById('confirmedBookings').textContent = data.confirmedBookings || 0;
            document.getElementById('totalImages').textContent = data.totalImages || 0;
        }
    } catch (error) {
        console.error('Error loading stats:', error);
    }
}

// Load bookings from API
async function loadBookings() {
    try {
        const response = await fetch(`${API_URL}/admin/bookings`, {
            headers: { 'Authorization': `Bearer ${adminToken}` }
        });

        if (!response.ok) {
            if (response.status === 401) {
                logout();
                return;
            }
            throw new Error('Failed to load bookings');
        }

        const data = await response.json();
        displayBookings(data.bookings || []);
    } catch (error) {
        showMessage('bookingMessage', 'Error loading bookings', 'error');
        console.error('Error:', error);
    }
}

// Display bookings in table
function displayBookings(bookings) {
    const tbody = document.getElementById('bookingsTable');
    tbody.innerHTML = '';

    if (bookings.length === 0) {
        tbody.innerHTML = '<tr><td colspan="8" style="text-align: center; padding: 30px;">No bookings yet</td></tr>';
        return;
    }

    bookings.forEach(booking => {
        const statusBadge = `badge-${booking.status}`;
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${booking.fullName}</td>
            <td>${booking.phone}</td>
            <td>${booking.eventType}</td>
            <td>${new Date(booking.eventDate).toLocaleDateString()}</td>
            <td>${booking.province}</td>
            <td>$${booking.budget}</td>
            <td><span class="badge ${statusBadge}">${booking.status}</span></td>
            <td>
                ${booking.status === 'pending' ? `<button class="action-btn btn-confirm" onclick="updateBookingStatus('${booking._id}', 'confirmed')">Confirm</button>` : ''}
                <button class="action-btn btn-delete" onclick="deleteBooking('${booking._id}')">Delete</button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

// Update booking status
async function updateBookingStatus(bookingId, newStatus) {
    try {
        const response = await fetch(`${API_URL}/admin/bookings/${bookingId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${adminToken}`
            },
            body: JSON.stringify({ status: newStatus })
        });

        if (!response.ok) {
            throw new Error('Failed to update booking');
        }

        showMessage('bookingMessage', 'Booking status updated successfully', 'success');
        loadBookings();
        loadDashboardStats();
    } catch (error) {
        showMessage('bookingMessage', 'Error updating booking', 'error');
        console.error('Error:', error);
    }
}

// Delete booking
async function deleteBooking(bookingId) {
    if (!confirm('Are you sure you want to delete this booking?')) return;

    try {
        const response = await fetch(`${API_URL}/admin/bookings/${bookingId}`, {
            method: 'DELETE',
            headers: { 'Authorization': `Bearer ${adminToken}` }
        });

        if (!response.ok) {
            throw new Error('Failed to delete booking');
        }

        showMessage('bookingMessage', 'Booking deleted successfully', 'success');
        loadBookings();
        loadDashboardStats();
    } catch (error) {
        showMessage('bookingMessage', 'Error deleting booking', 'error');
        console.error('Error:', error);
    }
}

// Load gallery images
async function loadGallery() {
    try {
        const response = await fetch(`${API_URL}/images`);

        if (!response.ok) {
            throw new Error('Failed to load gallery');
        }

        const data = await response.json();
        displayGallery(data.images || data || []);
    } catch (error) {
        showMessage('galleryMessage', 'Error loading gallery', 'error');
        console.error('Error:', error);
    }
}

// Display gallery
function displayGallery(images) {
    const gallery = document.getElementById('galleryGrid');
    gallery.innerHTML = '';

    if (images.length === 0) {
        gallery.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 40px;">No images in gallery yet</p>';
        return;
    }

    images.forEach(image => {
        const card = document.createElement('div');
        card.className = 'gallery-card';
        
        const editBtn = document.createElement('button');
        editBtn.className = 'edit-btn';
        editBtn.innerHTML = '<i class="fas fa-edit"></i> Edit';
        editBtn.onclick = () => openEditModal(image._id, image.title, image.category, image.description || '');
        
        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'delete-btn';
        deleteBtn.innerHTML = '<i class="fas fa-trash"></i> Delete';
        deleteBtn.onclick = () => deleteImage(image._id);
        
        const actionsDiv = document.createElement('div');
        actionsDiv.className = 'gallery-card-actions';
        actionsDiv.appendChild(editBtn);
        actionsDiv.appendChild(deleteBtn);
        
        const infoDiv = document.createElement('div');
        infoDiv.className = 'gallery-card-info';
        
        const titleDiv = document.createElement('div');
        titleDiv.className = 'gallery-card-title';
        titleDiv.textContent = image.title;
        
        const categoryDiv = document.createElement('div');
        categoryDiv.className = 'gallery-card-category';
        categoryDiv.textContent = image.category;
        
        infoDiv.appendChild(titleDiv);
        infoDiv.appendChild(categoryDiv);
        infoDiv.appendChild(actionsDiv);
        
        const imgElement = document.createElement('img');
        imgElement.src = image.imageUrl;
        imgElement.alt = image.title;
        imgElement.className = 'gallery-card-image';
        
        card.appendChild(imgElement);
        card.appendChild(infoDiv);
        gallery.appendChild(card);
    });
}

// Delete image
async function deleteImage(imageId) {
    if (!confirm('Are you sure you want to delete this image?')) return;

    try {
        const response = await fetch(`${API_URL}/images/${imageId}`, {
            method: 'DELETE',
            headers: { 'Authorization': `Bearer ${adminToken}` }
        });

        if (!response.ok) {
            throw new Error('Failed to delete image');
        }

        showMessage('galleryMessage', 'Image deleted successfully', 'success');
        loadGallery();
        loadDashboardStats();
    } catch (error) {
        showMessage('galleryMessage', 'Error deleting image', 'error');
        console.error('Error:', error);
    }
}

// Open edit modal (simple implementation)
async function openEditModal(imageId, title, category, description) {
    const newTitle = prompt('Enter new title:', title);
    if (newTitle === null) return;

    const newCategory = prompt('Enter category (Wedding/Birthday/Baby Shower/Engagement/Corporate/Gift):', category);
    if (newCategory === null) return;

    const newDescription = prompt('Enter description:', description);
    if (newDescription === null) return;

    try {
        const response = await fetch(`${API_URL}/images/${imageId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${adminToken}`
            },
            body: JSON.stringify({
                title: newTitle,
                category: newCategory,
                description: newDescription
            })
        });

        if (!response.ok) {
            throw new Error('Failed to update image');
        }

        showMessage('galleryMessage', 'Image updated successfully', 'success');
        loadGallery();
    } catch (error) {
        showMessage('galleryMessage', 'Error updating image', 'error');
        console.error('Error:', error);
    }
}

// Setup form listeners
function setupFormListeners() {
    const uploadForm = document.getElementById('uploadForm');
    const imageFileInput = document.getElementById('imageFile');

    // Image preview on file select
    imageFileInput.addEventListener('change', function(e) {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(event) {
                const preview = document.getElementById('imagePreview');
                const previewImg = document.getElementById('previewImg');
                previewImg.src = event.target.result;
                preview.style.display = 'block';
            };
            reader.readAsDataURL(file);
        }
    });

    // Handle form submission
    uploadForm.addEventListener('submit', async function(e) {
        e.preventDefault();

        const formData = new FormData();
        formData.append('image', document.getElementById('imageFile').files[0]);
        formData.append('title', document.getElementById('imageTitle').value);
        formData.append('category', document.getElementById('imageCategory').value);
        formData.append('description', document.getElementById('imageDescription').value);

        try {
            const button = uploadForm.querySelector('.submit-btn');
            button.disabled = true;
            button.textContent = 'Uploading...';

            const response = await fetch(`${API_URL}/images/upload`, {
                method: 'POST',
                headers: { 'Authorization': `Bearer ${adminToken}` },
                body: formData
            });

            if (!response.ok) {
                const error = await response.json();
                throw new Error(error.message || 'Failed to upload image');
            }

            showMessage('uploadMessage', 'Image uploaded successfully!', 'success');
            uploadForm.reset();
            document.getElementById('imagePreview').style.display = 'none';
            loadGallery();
            loadDashboardStats();

            // Reset button
            button.disabled = false;
            button.innerHTML = '<i class="fas fa-upload"></i> Upload Image';
        } catch (error) {
            showMessage('uploadMessage', error.message || 'Error uploading image', 'error');
            console.error('Error:', error);
            const button = uploadForm.querySelector('.submit-btn');
            button.disabled = false;
            button.innerHTML = '<i class="fas fa-upload"></i> Upload Image';
        }
    });
}

// Show message helper
function showMessage(elementId, message, type) {
    const msgElement = document.getElementById(elementId);
    msgElement.textContent = message;
    msgElement.className = `message ${type} show`;

    setTimeout(() => {
        msgElement.classList.remove('show');
    }, 5000);
}

// Logout function
function logout() {
    if (confirm('Are you sure you want to logout?')) {
        localStorage.removeItem('adminToken');
        localStorage.removeItem('adminEmail');
        window.location.href = 'index.html';
    }
}
