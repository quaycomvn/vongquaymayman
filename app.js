const wheel = document.getElementById('wheel');
const btn = document.getElementById('btnSpin');
const result = document.getElementById('result');

const prizes = [
  'Voucher 10%',
  'Voucher 20%',
  'Miễn phí ship',
  'Quà bí mật',
  'Voucher 5%',
  'Thêm lượt quay',
  'Sticker',
  'Chúc may mắn'
];
const segment = 360 / prizes.length;
let spinning = false;
let currentRotation = 0;

btn.addEventListener('click', () => {
  if (spinning) return;
  spinning = true;
  btn.disabled = true;
  result.textContent = '';

  const index = Math.floor(Math.random() * prizes.length);
  const targetAngle = 360 - (index * segment + segment / 2);
  const extra = 360 * (3 + Math.floor(Math.random() * 3));
  const finalRotation = currentRotation + extra + targetAngle;

  wheel.style.transform = `rotate(${finalRotation}deg)`;

  setTimeout(() => {
    currentRotation = finalRotation % 360;
    result.textContent = `Kết quả: ${prizes[index]}`;
    btn.disabled = false;
    spinning = false;
  }, 4200);
});