// js/script.js

let properties = JSON.parse(localStorage.getItem('properties')) || [
    { id: 1, location: 'New York', type: 'Apartment', price: 120000, smart: true, image: 'https://via.placeholder.com/400x300?text=Property+1', tour: 'https://www.youtube.com/embed/dQw4w9WgXcQ', desc: 'A beautiful cozy apartment.' },
    { id: 2, location: 'Los Angeles', type: 'House', price: 350000, smart: false, image: 'https://via.placeholder.com/400x300?text=Property+2', tour: '', desc: 'Spacious family house.' },
    { id: 3, location: 'Miami', type: 'Condo', price: 500000, smart: true, image: 'https://via.placeholder.com/400x300?text=Property+3', tour: '', desc: 'Luxury condo with ocean views.' }
];
let agents = JSON.parse(localStorage.getItem('agents')) || [
    { id: 1, name: 'John Doe', email: 'john@example.com', phone: '123-456-7890', photo: 'https://via.placeholder.com/150?text=Agent+1' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', phone: '987-654-3210', photo: 'https://via.placeholder.com/150?text=Agent+2' }
];
let favorites = JSON.parse(localStorage.getItem('favorites')) || [];

function generateId(array) {
    return array.length ? Math.max(...array.map(item => item.id)) + 1 : 1;
}

function renderFeaturedProperties(filtered = properties) {
    const grid = document.getElementById('featured-properties');
    if (grid) {
        grid.innerHTML = '';
        filtered.forEach(prop => {
            const card = createPropertyCard(prop);
            grid.appendChild(card);
        });
        document.getElementById('last-updated-time').textContent = new Date().toLocaleString('en-US', { timeZone: 'Asia/Kolkata', hour12: true });
    }
}

function renderFavorites() {
    const favoritesList = document.getElementById('favorites-list');
    if (favoritesList) {
        favoritesList.innerHTML = '';
        favorites.forEach(id => {
            const prop = properties.find(p => p.id == id);
            if (prop) {
                const card = createPropertyCard(prop, true);
                favoritesList.appendChild(card);
            }
        });
    }
}

function createPropertyCard(prop, isFavorite = false) {
    const card = document.createElement('div');
    card.classList.add('property-card');
    card.innerHTML = `
        <img src="${prop.image}" alt="Property" loading="lazy">
        <div class="info">
            <h3>${prop.location}</h3>
            <p>Type: ${prop.type}</p>
            <p>Price: ₹${prop.price}</p>
            ${prop.smart ? '<p>Smart Home Enabled</p>' : ''}
            <button class="view" onclick="viewProperty(${prop.id})">View Details</button>
            <button class="cta" onclick="toggleFavorite(${prop.id})">${favorites.includes(prop.id) ? 'Remove Favorite' : 'Add to Favorite'}</button>
        </div>
    `;
    return card;
}

function filterProperties() {
    const location = document.getElementById('home-location')?.value.toLowerCase() || '';
    const type = document.getElementById('home-type')?.value.toLowerCase() || '';
    const minPrice = parseFloat(document.getElementById('home-min-price')?.value) || 0;
    const maxPrice = parseFloat(document.getElementById('home-max-price')?.value) || Infinity;
    const smart = document.getElementById('home-smart')?.checked || false;

    const filtered = properties.filter(prop => 
        prop.location.toLowerCase().includes(location) &&
        (type === '' || prop.type.toLowerCase() === type) &&
        prop.price >= minPrice &&
        prop.price <= maxPrice &&
        (!smart || prop.smart)
    );
    renderFeaturedProperties(filtered);
}

function toggleFavorite(id) {
    const index = favorites.indexOf(id);
    if (index > -1) {
        favorites.splice(index, 1);
    } else {
        favorites.push(id);
    }
    localStorage.setItem('favorites', JSON.stringify(favorites));
    renderFeaturedProperties();
    renderFavorites();
}

function viewProperty(id) {
    const prop = properties.find(p => p.id == id);
    document.getElementById('modal-image').src = prop.image;
    document.getElementById('modal-location').textContent = `Location: ${prop.location}`;
    document.getElementById('modal-type').textContent = `Type: ${prop.type}`;
    document.getElementById('modal-price').textContent = `Price: ₹${prop.price}`;
    document.getElementById('modal-smart').textContent = prop.smart ? 'Smart Home: Yes' : 'Smart Home: No';
    document.getElementById('modal-desc').textContent = prop.desc;
    document.getElementById('modal-tour').src = prop.tour || '';
    document.getElementById('property-modal').style.display = 'block';
    initMap('modal-map', 40.7128, -74.0060); // Default to New York if no coordinates
}

function inquireProperty() {
    alert('Inquiry sent! (Simulated)');
}

function validateAndGetValue(textInput, sliderInput, min, max, step, defaultValue, isFloat = false) {
    let value = parseFloat(textInput.value) || parseFloat(sliderInput.value) || defaultValue;
    if (isNaN(value)) value = defaultValue;
    const multiplier = 1 / step;
    value = Math.round(value * multiplier) / multiplier; // Round to nearest step
    value = Math.max(min, Math.min(max, value));
    textInput.value = isFloat ? value.toFixed(2) : value;
    sliderInput.value = value;
    return value;
}

function updateValueWithoutRounding(textInput, sliderInput, value) {
    textInput.value = value;
    sliderInput.value = value;
    return value;
}

document.getElementById('mortgage-form')?.addEventListener('submit', function(e) {
    e.preventDefault();
    if (!this.checkValidity()) {
        this.reportValidity();
        return;
    }
    const loanAmountText = document.getElementById('loan-amount-text');
    const loanAmountSlider = document.getElementById('loan-amount');
    const interestRateText = document.getElementById('interest-rate-text');
    const interestRateSlider = document.getElementById('interest-rate');
    const loanTermText = document.getElementById('loan-term-text');
    const loanTermSlider = document.getElementById('loan-term');

    const amount = validateAndGetValue(loanAmountText, loanAmountSlider, 100000, 10000000, 10000, 1000000);
    const rate = validateAndGetValue(interestRateText, interestRateSlider, 0, 10, 0.01, 3.5, true) / 100 / 12;
    const term = validateAndGetValue(loanTermText, loanTermSlider, 1, 30, 1, 15) * 12;

    const payment = (amount * rate * Math.pow(1 + rate, term)) / (Math.pow(1 + rate, term) - 1);
    document.getElementById('monthly-payment').textContent = `Monthly Payment: ₹${payment.toFixed(2)}`;
    updateRangeValues();
});

function updateRangeValues() {
    const loanAmountText = document.getElementById('loan-amount-text');
    const loanAmountSlider = document.getElementById('loan-amount');
    const interestRateText = document.getElementById('interest-rate-text');
    const interestRateSlider = document.getElementById('interest-rate');
    const loanTermText = document.getElementById('loan-term-text');
    const loanTermSlider = document.getElementById('loan-term');

    if (loanAmountText && loanAmountSlider) {
        const value = validateAndGetValue(loanAmountText, loanAmountSlider, 100000, 10000000, 10000, 1000000);
        document.getElementById('loan-amount-value').textContent = value;
    }
    if (interestRateText && interestRateSlider) {
        const value = validateAndGetValue(interestRateText, interestRateSlider, 0, 10, 0.01, 3.5, true);
        document.getElementById('interest-rate-value').textContent = value.toFixed(2);
    }
    if (loanTermText && loanTermSlider) {
        const value = validateAndGetValue(loanTermText, loanTermSlider, 1, 30, 1, 15);
        document.getElementById('loan-term-value').textContent = value;
    }
}

document.getElementById('loan-amount')?.addEventListener('input', function() {
    const value = updateValueWithoutRounding(document.getElementById('loan-amount-text'), this, this.value);
    document.getElementById('loan-amount-value').textContent = value;
});

document.getElementById('interest-rate')?.addEventListener('input', function() {
    const value = updateValueWithoutRounding(document.getElementById('interest-rate-text'), this, this.value);
    document.getElementById('interest-rate-value').textContent = value;
});

document.getElementById('loan-term')?.addEventListener('input', function() {
    const value = updateValueWithoutRounding(document.getElementById('loan-term-text'), this, this.value);
    document.getElementById('loan-term-value').textContent = value;
});

document.getElementById('loan-amount-text')?.addEventListener('input', function() {
    const value = updateValueWithoutRounding(this, document.getElementById('loan-amount'), this.value);
    document.getElementById('loan-amount-value').textContent = value;
});

document.getElementById('interest-rate-text')?.addEventListener('input', function() {
    const value = updateValueWithoutRounding(this, document.getElementById('interest-rate'), this.value);
    document.getElementById('interest-rate-value').textContent = value;
});

document.getElementById('loan-term-text')?.addEventListener('input', function() {
    const value = updateValueWithoutRounding(this, document.getElementById('loan-term'), this.value);
    document.getElementById('loan-term-value').textContent = value;
});

document.getElementById('loan-amount-text')?.addEventListener('blur', function() {
    const value = validateAndGetValue(this, document.getElementById('loan-amount'), 100000, 10000000, 10000, 1000000);
    document.getElementById('loan-amount-value').textContent = value;
    if (document.getElementById('mortgage-form').checkValidity()) {
        document.getElementById('mortgage-form').dispatchEvent(new Event('submit'));
    }
});

document.getElementById('interest-rate-text')?.addEventListener('blur', function() {
    const value = validateAndGetValue(this, document.getElementById('interest-rate'), 0, 10, 0.01, 3.5, true);
    document.getElementById('interest-rate-value').textContent = value.toFixed(2);
    if (document.getElementById('mortgage-form').checkValidity()) {
        document.getElementById('mortgage-form').dispatchEvent(new Event('submit'));
    }
});

document.getElementById('loan-term-text')?.addEventListener('blur', function() {
    const value = validateAndGetValue(this, document.getElementById('loan-term'), 1, 30, 1, 15);
    document.getElementById('loan-term-value').textContent = value;
    if (document.getElementById('mortgage-form').checkValidity()) {
        document.getElementById('mortgage-form').dispatchEvent(new Event('submit'));
    }
});

document.getElementById('newsletter-form')?.addEventListener('submit', function(e) {
    e.preventDefault();
    const email = document.getElementById('newsletter-email');
    const feedback = document.getElementById('newsletter-feedback');
    if (!this.checkValidity()) {
        feedback.textContent = 'Please enter a valid email address.';
        feedback.style.color = '#d97706';
        email.style.borderColor = '#d97706';
        return;
    }
    alert('Subscribed! (Simulated)');
    this.reset();
    feedback.textContent = 'Thank you for subscribing!';
    feedback.style.color = '#f97316';
    email.style.borderColor = '';
});

document.getElementById('newsletter-email')?.addEventListener('input', function() {
    const feedback = document.getElementById('newsletter-feedback');
    if (!this.checkValidity()) {
        feedback.textContent = 'Please enter a valid email address.';
        feedback.style.color = '#d97706';
        this.style.borderColor = '#d97706';
    } else {
        feedback.textContent = '';
        this.style.borderColor = '';
    }
});

document.getElementById('contact-form')?.addEventListener('submit', function(e) {
    e.preventDefault();
    if (!this.checkValidity()) return;
    alert('Message sent! (Simulated)');
    this.reset();
});

document.getElementById('property-form')?.addEventListener('submit', function(e) {
    e.preventDefault();
    if (!this.checkValidity()) return;
    const id = document.getElementById('property-id').value || generateId(properties);
    const location = document.getElementById('property-location').value;
    const type = document.getElementById('property-type').value;
    const price = document.getElementById('property-price').value;
    const smart = document.getElementById('property-smart').checked;
    const imageSource = document.querySelector('input[name="image-source"]:checked').value;
    let image;
    if (imageSource === 'upload') {
        const fileInput = document.getElementById('property-image-file');
        const file = fileInput.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(e) {
                image = e.target.result;
                saveProperty({ id, location, type, price, smart, image, tour: document.getElementById('property-tour').value, desc: document.getElementById('property-desc').value });
            };
            reader.readAsDataURL(file);
            return;
        }
    } else {
        image = document.getElementById('property-image-url').value;
    }
    const tour = document.getElementById('property-tour').value;
    const desc = document.getElementById('property-desc').value;
    saveProperty({ id, location, type, price, smart, image, tour, desc });
});

function saveProperty(property) {
    const index = properties.findIndex(p => p.id == property.id);
    if (index > -1) {
        properties[index] = property;
    } else {
        properties.push(property);
    }
    localStorage.setItem('properties', JSON.stringify(properties));
    renderProperties();
    renderFeaturedProperties();
    renderFavorites();
    document.getElementById('property-form').reset();
    document.getElementById('image-preview').style.display = 'none';
}

function renderProperties() {
    const tbody = document.getElementById('properties-table')?.querySelector('tbody');
    if (tbody) {
        tbody.innerHTML = '';
        properties.forEach(prop => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${prop.id}</td>
                <td>${prop.location}</td>
                <td>${prop.type}</td>
                <td>₹${prop.price}</td>
                <td>
                    <button class="view" onclick="viewProperty(${prop.id})">View</button>
                    <button class="edit" onclick="editProperty(${prop.id})">Edit</button>
                    <button class="delete" onclick="deleteProperty(${prop.id})">Delete</button>
                </td>
            `;
            tbody.appendChild(tr);
        });
    }
}

function editProperty(id) {
    const prop = properties.find(p => p.id == id);
    document.getElementById('property-id').value = prop.id;
    document.getElementById('property-location').value = prop.location;
    document.getElementById('property-type').value = prop.type;
    document.getElementById('property-price').value = prop.price;
    document.getElementById('property-smart').checked = prop.smart;
    const isBase64 = prop.image.startsWith('data:image');
    document.querySelector('input[name="image-source"][value="' + (isBase64 ? 'upload' : 'url') + '"]').checked = true;
    document.getElementById('property-image-file').style.display = isBase64 ? 'block' : 'none';
    document.getElementById('property-image-url').style.display = isBase64 ? 'none' : 'block';
    document.getElementById('property-image-url').value = isBase64 ? '' : prop.image;
    document.getElementById('image-preview').src = prop.image;
    document.getElementById('image-preview').style.display = 'block';
    document.getElementById('property-tour').value = prop.tour;
    document.getElementById('property-desc').value = prop.desc;
    toggleImageInput();
}

function deleteProperty(id) {
    if (confirm('Are you sure you want to delete this property?')) {
        properties = properties.filter(p => p.id != id);
        localStorage.setItem('properties', JSON.stringify(properties));
        renderProperties();
        renderFeaturedProperties();
        renderFavorites();
    }
}

document.getElementById('agent-form')?.addEventListener('submit', function(e) {
    e.preventDefault();
    if (!this.checkValidity()) return;
    const id = document.getElementById('agent-id').value || generateId(agents);
    const name = document.getElementById('agent-name').value;
    const email = document.getElementById('agent-email').value;
    const phone = document.getElementById('agent-phone').value;
    const photo = document.getElementById('agent-photo').value;

    const index = agents.findIndex(a => a.id == id);
    if (index > -1) {
        agents[index] = { id, name, email, phone, photo };
    } else {
        agents.push({ id, name, email, phone, photo });
    }
    localStorage.setItem('agents', JSON.stringify(agents));
    renderAgents();
    this.reset();
});

function renderAgents() {
    const tbody = document.getElementById('agents-table')?.querySelector('tbody');
    const grid = document.getElementById('agents-grid');
    if (tbody) {
        tbody.innerHTML = '';
        agents.forEach(agent => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${agent.id}</td>
                <td>${agent.name}</td>
                <td>${agent.email}</td>
                <td>${agent.phone}</td>
                <td><img src="${agent.photo}" alt="${agent.name}" loading="lazy"></td>
                <td>
                    <button class="edit" onclick="editAgent(${agent.id})">Edit</button>
                    <button class="delete" onclick="deleteAgent(${agent.id})">Delete</button>
                </td>
            `;
            tbody.appendChild(tr);
        });
    }
    if (grid) {
        grid.innerHTML = '';
        agents.forEach(agent => {
            const card = document.createElement('div');
            card.classList.add('agent-card');
            card.innerHTML = `
                <img src="${agent.photo}" alt="${agent.name}" loading="lazy">
                <h3>${agent.name}</h3>
                <p>Email: ${agent.email}</p>
                <p>Phone: ${agent.phone}</p>
                <button class="edit" onclick="editAgent(${agent.id})">Edit</button>
                <button class="delete" onclick="deleteAgent(${agent.id})">Delete</button>
            `;
            grid.appendChild(card);
        });
    }
}

function editAgent(id) {
    const agent = agents.find(a => a.id == id);
    document.getElementById('agent-id').value = agent.id;
    document.getElementById('agent-name').value = agent.name;
    document.getElementById('agent-email').value = agent.email;
    document.getElementById('agent-phone').value = agent.phone;
    document.getElementById('agent-photo').value = agent.photo;
}

function deleteAgent(id) {
    if (confirm('Are you sure you want to delete this agent?')) {
        agents = agents.filter(a => a.id != id);
        localStorage.setItem('agents', JSON.stringify(agents));
        renderAgents();
    }
}

function searchTable(tableId, searchTerm) {
    const table = document.getElementById(tableId);
    const trs = table.querySelectorAll('tbody tr');
    trs.forEach(tr => {
        const text = tr.textContent.toLowerCase();
        tr.style.display = text.includes(searchTerm.toLowerCase()) ? '' : 'none';
    });
}

function filterTable(tableId, filterValue, colIndex) {
    const table = document.getElementById(tableId);
    const trs = table.querySelectorAll('tbody tr');
    trs.forEach(tr => {
        const value = tr.cells[colIndex].textContent.toLowerCase();
        tr.style.display = filterValue === '' || value === filterValue.toLowerCase() ? '' : 'none';
    });
}

function sortTable(tableId, colIndex) {
    const table = document.getElementById(tableId);
    const tbody = table.querySelector('tbody');
    const rows = Array.from(tbody.rows);
    const ascending = table.dataset.sortOrder !== 'asc';
    table.dataset.sortOrder = ascending ? 'asc' : 'desc';

    rows.sort((a, b) => {
        let valA = a.cells[colIndex].textContent.trim();
        let valB = b.cells[colIndex].textContent.trim();
        valA = isNaN(valA) ? valA.toLowerCase() : parseFloat(valA);
        valB = isNaN(valB) ? valB.toLowerCase() : parseFloat(valB);
        return ascending ? (valA > valB ? 1 : -1) : (valA < valB ? 1 : -1);
    });

    rows.forEach(row => tbody.appendChild(row));
}

function toggleImageInput() {
    const imageSource = document.querySelector('input[name="image-source"]:checked').value;
    document.getElementById('property-image-file').style.display = imageSource === 'upload' ? 'block' : 'none';
    document.getElementById('property-image-url').style.display = imageSource === 'url' ? 'block' : 'none';
}

document.querySelectorAll('input[name="image-source"]').forEach(radio => {
    radio.addEventListener('change', toggleImageInput);
});

document.getElementById('property-image-file')?.addEventListener('change', function(e) {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            const preview = document.getElementById('image-preview');
            preview.src = e.target.result;
            preview.style.display = 'block';
        };
        reader.readAsDataURL(file);
    }
});

document.getElementById('toggle-view')?.addEventListener('click', function() {
    const table = document.getElementById('agents-table');
    const grid = document.getElementById('agents-grid');
    if (table.style.display !== 'none') {
        table.style.display = 'none';
        grid.classList.add('active');
        this.textContent = 'Toggle Table View';
    } else {
        table.style.display = '';
        grid.classList.remove('active');
        this.textContent = 'Toggle Card View';
    }
});

function updateDateTime() {
    const now = new Date();
    now.setHours(2 + 5); // Adjust to 02:01 AM IST (UTC+5:30) from system time
    now.setMinutes(1);
    const options = { timeZone: 'Asia/Kolkata', hour12: true, weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' };
    document.getElementById('datetime').textContent = now.toLocaleString('en-US', options);
    setTimeout(updateDateTime, 1000); // Update every second
}

// Login form validation
function handleLogin(event) {
    event.preventDefault();
    const email = document.getElementById('email')?.value;
    const password = document.getElementById('password')?.value;
    const errorElement = document.getElementById('login-error');

    // Debug: Check if on correct page
    if (window.location.pathname.includes('register.html')) {
        console.warn('Warning: Login form detected on register.html');
        return;
    }

    if (!errorElement) return; // Exit if not on login page

    errorElement.style.display = 'none';
    errorElement.textContent = '';

    if (!email || !password) {
        errorElement.textContent = 'Please fill in all fields';
        errorElement.style.display = 'block';
        errorElement.style.color = '#ef4444'; // Red for error
        errorElement.classList.add('shake');
        setTimeout(() => errorElement.classList.remove('shake'), 500);
        return;
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
        errorElement.textContent = 'Please enter a valid email';
        errorElement.style.display = 'block';
        errorElement.style.color = '#ef4444'; // Red for error
        errorElement.classList.add('shake');
        setTimeout(() => errorElement.classList.remove('shake'), 500);
        return;
    }

    // Log form details to console
    console.log('Login Details:', { email, password });

    // Display thank you message
    errorElement.textContent = 'Thank you for logging in!';
    errorElement.style.display = 'block';
    errorElement.style.color = '#16a34a'; // Green for success
    errorElement.classList.remove('shake');

    // Simulate backend API call (replace with actual API call)
    // Example:
    // fetch('/api/login', {
    //     method: 'POST',
    //     headers: { 'Content-Type': 'application/json' },
    //     body: JSON.stringify({ email, password })
    // })
    // .then(response => response.json())
    // .then(data => {
    //     if (data.success) {
    //         localStorage.setItem('user', JSON.stringify(data.user));
    //         errorElement.textContent = 'Thank you for logging in!';
    //         errorElement.style.display = 'block';
    //         errorElement.style.color = '#16a34a';
    //         setTimeout(() => {
    //             window.location.href = 'index.html';
    //         }, 2000);
    //     } else {
    //         errorElement.textContent = data.message || 'Login failed';
    //         errorElement.style.display = 'block';
    //         errorElement.style.color = '#ef4444';
    //         errorElement.classList.add('shake');
    //         setTimeout(() => errorElement.classList.remove('shake'), 500);
    //     }
    // })
    // .catch(error => {
    //     errorElement.textContent = 'An error occurred. Please try again.';
    //     errorElement.style.display = 'block';
    //     errorElement.style.color = '#ef4444';
    //     errorElement.classList.add('shake');
    //     setTimeout(() => errorElement.classList.remove('shake'), 500);
    // });

    // Redirect to index.html after 2 seconds
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 2000);
}

// Register form validation
function handleRegister(event) {
    event.preventDefault();
    const name = document.getElementById('name')?.value;
    const email = document.getElementById('email')?.value;
    const password = document.getElementById('password')?.value;
    const confirmPassword = document.getElementById('confirm-password')?.value;
    const errorElement = document.getElementById('register-error');

    // Debug: Check if on correct page
    if (window.location.pathname.includes('login.html')) {
        console.warn('Warning: Register form detected on login.html');
        return;
    }

    if (!errorElement) return; // Exit if not on register page

    errorElement.style.display = 'none';
    errorElement.textContent = '';

    if (!name || !email || !password || !confirmPassword) {
        errorElement.textContent = 'Please fill in all fields';
        errorElement.style.display = 'block';
        errorElement.style.color = '#ef4444'; // Red for error
        errorElement.classList.add('shake');
        setTimeout(() => errorElement.classList.remove('shake'), 500);
        return;
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
        errorElement.textContent = 'Please enter a valid email';
        errorElement.style.display = 'block';
        errorElement.style.color = '#ef4444'; // Red for error
        errorElement.classList.add('shake');
        setTimeout(() => errorElement.classList.remove('shake'), 500);
        return;
    }

    if (password.length < 6) {
        errorElement.textContent = 'Password must be at least 6 characters';
        errorElement.style.display = 'block';
        errorElement.style.color = '#ef4444'; // Red for error
        errorElement.classList.add('shake');
        setTimeout(() => errorElement.classList.remove('shake'), 500);
        return;
    }

    if (password !== confirmPassword) {
        errorElement.textContent = 'Passwords do not match';
        errorElement.style.display = 'block';
        errorElement.style.color = '#ef4444'; // Red for error
        errorElement.classList.add('shake');
        setTimeout(() => errorElement.classList.remove('shake'), 500);
        return;
    }

    // Log form details to console
    console.log('Registration Details:', { name, email, password });

    // Display thank you message
    errorElement.textContent = 'Thank you for registering!';
    errorElement.style.display = 'block';
    errorElement.style.color = '#16a34a'; // Green for success
    errorElement.classList.remove('shake');

    // Simulate backend API call (replace with actual API call)
    // Example:
    // fetch('/api/register', {
    //     method: 'POST',
    //     headers: { 'Content-Type': 'application/json' },
    //     body: JSON.stringify({ name, email, password })
    // })
    // .then(response => response.json())
    // .then(data => {
    //     if (data.success) {
    //         errorElement.textContent = 'Thank you for registering!';
    //         errorElement.style.display = 'block';
    //         errorElement.style.color = '#16a34a';
    //         setTimeout(() => {
    //             window.location.href = 'login.html';
    //         }, 2000);
    //     } else {
    //         errorElement.textContent = data.message || 'Registration failed';
    //         errorElement.style.display = 'block';
    //         errorElement.style.color = '#ef4444';
    //         errorElement.classList.add('shake');
    //         setTimeout(() => errorElement.classList.remove('shake'), 500);
    //     }
    // })
    // .catch(error => {
    //     errorElement.textContent = 'An error occurred. Please try again.';
    //     errorElement.style.display = 'block';
    //     errorElement.style.color = '#ef4444';
    //     errorElement.classList.add('shake');
    //     setTimeout(() => errorElement.classList.remove('shake'), 500);
    // });

    // Redirect to login.html after 2 seconds
    setTimeout(() => {
        window.location.href = 'login.html';
    }, 2000);
}

// Initialize event listeners for login and register forms
document.getElementById('login-form')?.addEventListener('submit', handleLogin);
document.getElementById('register-form')?.addEventListener('submit', handleRegister);

// Debug page load to ensure correct form is loaded
document.addEventListener('DOMContentLoaded', () => {
    console.log('Page loaded:', window.location.pathname);
    if (document.getElementById('login-form')) {
        console.log('Login form detected');
    }
    if (document.getElementById('register-form')) {
        console.log('Register form detected');
    }
});

if (document.getElementById('home')) {
    renderFeaturedProperties();
    renderFavorites();
    updateDateTime(); // Start the clock
    updateRangeValues();
}
if (document.getElementById('properties')) {
    renderProperties();
    toggleImageInput();
}
if (document.getElementById('agents')) renderAgents();
if (document.getElementById('calculator')) updateRangeValues();

function closeModal() {
    document.getElementById('property-modal').style.display = 'none';
}
window.onclick = function(event) {
    const modal = document.getElementById('property-modal');
    if (event.target == modal) closeModal();
};

// Placeholder for Google Maps initialization
function initMap(mapId, lat, lng) {
    console.log(`Initializing map for ${mapId} at coordinates: ${lat}, ${lng}`);
    // Add Google Maps API code here if needed
    // Example:
    // const map = new google.maps.Map(document.getElementById(mapId), {
    //     center: { lat, lng },
    //     zoom: 8
    // });
}