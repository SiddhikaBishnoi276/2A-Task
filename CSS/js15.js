document.querySelectorAll('.filters button').forEach(button => {
    button.addEventListener('click', function() {
        const filter = this.getAttribute('data-filter');
        
        document.querySelectorAll('.photo').forEach(photo => {
            const category = photo.getAttribute('data-category');
            
            if (filter === 'all' || category === filter) {
                photo.classList.remove('hidden');
            } else {
                photo.classList.add('hidden');
            }
        });
    });
});
