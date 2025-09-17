document.addEventListener('click', function(e) {
    //if (e.target.classList.contains('toggle-icon')) {
        const icon = e.target;
        const question = icon.closest('.question');
        const paragraph = question.querySelector('.paragraph');
        const plusIcon = icon.getAttribute('data-plus');
        const minusIcon = icon.getAttribute('data-minus');
        
        paragraph.classList.toggle('show');
        
        if (paragraph.classList.contains('show')) {
            icon.src = minusIcon;
            //icon.alt = 'disappear';
        } else {
            icon.src = plusIcon;
            //icon.alt = 'appear';
        }
    //}
});