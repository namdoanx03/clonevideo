document.addEventListener("DOMContentLoaded", () => {
    const preloadTimer = document.querySelector('.preload_timer');
    const preloadContainer = document.querySelector('.preload_container');
    const video = document.querySelector('.productVideo');

    video.pause(); // блокируем воспроизведение под прелоадером

    let timer = 5;
    const preloadShownAt = Date.now();

    // запускаем счётчик
    const interval = setInterval(() => {
        if (timer >= 0) {
            preloadTimer.textContent = timer;
            timer--;
        }
    }, 1000);

    // когда видео готово
    video.addEventListener('canplaythrough', () => {
        const elapsed = Date.now() - preloadShownAt;
        const minPreloadTime = 3000;

        const delay = Math.max(0, minPreloadTime - elapsed);

        setTimeout(() => {
            clearInterval(interval); // останавливаем счётчик
            preloadContainer.classList.add('Deactivate'); // плавно убираем
            video.play(); // запускаем видео
        }, delay);
    });
});