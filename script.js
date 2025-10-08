
// const eyes = document.querySelectorAll('.eye');
const pupils = document.querySelectorAll('.pupil');

document.addEventListener('mousemove', e => {
    const mouseX = e.clientX;
    const mouseY = e.clientY;

    pupils.forEach(pupil => {
        const rekt = pupil.getBoundingClientRect();
        const anchorX = rekt.left + rekt.width / 2;
        const anchorY = rekt.top + rekt.height / 2;
    
        const angleDeg = angle(mouseX, mouseY, anchorX, anchorY);

        console.log(angleDeg);

        pupil.style.transform = `rotate(${90 + angleDeg}deg)`;
    })

});

const angle = (cx, cy, ex, ey) => {
    const dy = ey - cy;
    const dx = ex - cx;
    const rad = Math.atan2(dy, dx);
    const deg = rad * 180 / Math.PI;

    return deg;
}