document.documentElement.classList.add('js');

document.addEventListener('DOMContentLoaded', () => {
    // Close button (browsers only allow close() on script-opened tabs)
    const btn = document.getElementById('close-btn');
    if (btn) {
        btn.addEventListener('click', () => {
            window.close();
            setTimeout(() => { if (!window.closed) location.href = 'about:blank'; }, 100);
        });
    }

    // Timeline: reveal items on scroll
    const items = document.querySelectorAll('.timeline li');
    if (!('IntersectionObserver' in window)) {
        items.forEach(li => li.classList.add('in-view'));
        return;
    }
    const io = new IntersectionObserver((entries) => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                e.target.classList.add('in-view');
                io.unobserve(e.target);
            }
        });
    }, { threshold: 0.15 });
    items.forEach(li => io.observe(li));
});
