document.addEventListener('DOMContentLoaded', () => {
    
    const categoriesGrid = document.getElementById('categories-grid');
    const form = document.getElementById('create-ad-form');
    const errorMsg = document.getElementById('category-error');
    const MAX_CATEGORIES = 5;
    // Render category checkboxes
    window.CATEGORIES.forEach(cat => {
        const label = document.createElement('label');
        label.className = 'checkbox-label';
        
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.value = cat;
        checkbox.className = 'category-cb';
        
        // Enforce max 5 logic
        checkbox.addEventListener('change', () => {
            const checkedCount = document.querySelectorAll('.category-cb:checked').length;
            if (checkedCount > MAX_CATEGORIES) {
                checkbox.checked = false;
                alert(`Puedes seleccionar un máximo de ${MAX_CATEGORIES} categorías.`);
            }
        });
        label.appendChild(checkbox);
        label.appendChild(document.createTextNode(cat));
        
        categoriesGrid.appendChild(label);
    });
    // Helper: compress image to base64
    function compressImage(file, callback) {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = event => {
            const img = new Image();
            img.src = event.target.result;
            img.onload = () => {
                const canvas = document.createElement('canvas');
                // Target width for ads (max 800px to save space)
                const targetWidth = 800;
                const scale = targetWidth / img.width;
                const targetHeight = img.height * scale;
                canvas.width = targetWidth;
                canvas.height = targetHeight;
                const ctx = canvas.getContext('2d');
                ctx.drawImage(img, 0, 0, targetWidth, targetHeight);
                // Compress to JPEG with 0.7 quality
                const dataUrl = canvas.toDataURL('image/jpeg', 0.7);
                callback(dataUrl);
            };
        };
    }
    // Handle Form Submit
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        // Validate categories
        const checkedBoxes = document.querySelectorAll('.category-cb:checked');
        if (checkedBoxes.length === 0 || checkedBoxes.length > MAX_CATEGORIES) {
            errorMsg.style.display = 'block';
            return;
        }
        errorMsg.style.display = 'none';
        const selectedCategories = Array.from(checkedBoxes).map(cb => cb.value);
        const adData = {
            titulo: document.getElementById('titulo').value.trim(),
            compania: document.getElementById('compania').value.trim(),
            descripcion: document.getElementById('descripcion').value.trim(),
            precio: document.getElementById('precio').value.trim(),
            contacto: document.getElementById('contacto').value.trim(),
            categories: selectedCategories
        };
        const fileInput = document.getElementById('foto');
        if (fileInput.files && fileInput.files[0]) {
            const file = fileInput.files[0];
            
            // Compress and save
            compressImage(file, (base64Image) => {
                adData.image = base64Image;
                
                try {
                    window.saveAd(adData);
                    alert("¡Anuncio creado con éxito!");
                    window.location.href = '../Home/index.html';
                } catch (err) {
                    if (err.name === 'QuotaExceededError') {
                        alert("El almacenamiento local está lleno. Intenta borrar anuncios antiguos o subir una imagen más pequeña.");
                    } else {
                        alert("Ocurrió un error al guardar el anuncio.");
                    }
                }
            });
        }
    });
});