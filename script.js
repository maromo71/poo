document.addEventListener('DOMContentLoaded', () => {
    const themeToggleBtn = document.getElementById('theme-toggle');
    const themeToggleDarkIcon = document.getElementById('theme-toggle-dark-icon');
    const themeToggleLightIcon = document.getElementById('theme-toggle-light-icon');

    const applyTheme = (isDark) => {
        document.documentElement.classList.toggle('dark', isDark);

        if (themeToggleDarkIcon && themeToggleLightIcon) {
            themeToggleDarkIcon.classList.toggle('hidden', isDark);
            themeToggleLightIcon.classList.toggle('hidden', !isDark);
        }
    };

    const storedTheme = localStorage.getItem('color-theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const isDarkModePreferred = storedTheme ? storedTheme === 'dark' : prefersDark;

    applyTheme(isDarkModePreferred);

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            const isDark = !document.documentElement.classList.contains('dark');
            localStorage.setItem('color-theme', isDark ? 'dark' : 'light');
            applyTheme(isDark);
        });
    }

    const accordionToggles = document.querySelectorAll('.accordion-toggle');

    accordionToggles.forEach((button) => {
        button.addEventListener('click', () => {
            const item = button.closest('.accordion-item');
            const content = item?.querySelector('.accordion-content');
            const isOpen = button.classList.contains('is-open');

            button.classList.toggle('is-open', !isOpen);
            content?.classList.toggle('is-open', !isOpen);
        });
    });
});