export async function renderAsset(type, coverUrl, artist, single) {
  return new Promise((resolve) => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = coverUrl;

    img.onload = () => {
      let width, height;
      switch (type) {
        case 'story': width = 1080; height = 1920; break;
        case 'thumbnail': width = 1280; height = 720; break;
        default: width = 1080; height = 1080;
      }
      canvas.width = width; canvas.height = height;

      if (type === 'story') {
        ctx.filter = 'blur(60px) brightness(0.4)';
        ctx.drawImage(img, -width, -height, width * 3, height * 3);
        ctx.filter = 'none';
        const mainW = width * 0.8;
        ctx.drawImage(img, (width - mainW) / 2, (height - mainW) / 2 - 100, mainW, mainW);
        drawNeonText(ctx, "PRE-SAVE NOW", width / 2, height - 400, 90, true);
        drawSimpleText(ctx, `${artist} - ${single}`, width / 2, height - 280, 45);
      } else if (type === 'thumbnail') {
        ctx.drawImage(img, 0, 0, width, height);
        ctx.fillStyle = 'rgba(0,0,0,0.5)';
        ctx.fillRect(0, 0, width, height);
        drawNeonText(ctx, single.toUpperCase(), width / 2, height / 2, 130, true);
        drawSimpleText(ctx, artist.toUpperCase(), width / 2, height / 2 + 110, 55);
        drawBadge(ctx, "OFFICIAL MUSIC VIDEO", width / 2, height - 120);
      } else {
        ctx.drawImage(img, 0, 0, width, height);
        const grad = ctx.createLinearGradient(0, height * 0.7, 0, height);
        grad.addColorStop(0, 'transparent'); grad.addColorStop(1, 'rgba(0,0,0,0.9)');
        ctx.fillStyle = grad; ctx.fillRect(0, height * 0.7, width, height * 0.3);
        drawNeonText(ctx, "OUT NOW", 80, height - 160, 110, false);
        drawSimpleText(ctx, `${artist} | ${single}`, 80, height - 80, 45, 'left');
      }
      resolve(canvas.toDataURL('image/jpeg', 0.9));
    };
  });
}

function drawNeonText(ctx, text, x, y, size, center = true) {
  ctx.font = `black ${size}px Inter, sans-serif`;
  ctx.textAlign = center ? 'center' : 'left';
  ctx.shadowColor = '#39ff14'; ctx.shadowBlur = 25;
  ctx.fillStyle = '#39ff14'; ctx.fillText(text, x, y);
  ctx.shadowBlur = 0; ctx.fillStyle = '#ffffff'; ctx.fillText(text, x, y);
}

function drawSimpleText(ctx, text, x, y, size, align = 'center') {
  ctx.font = `600 ${size}px Inter, sans-serif`;
  ctx.textAlign = align;
  ctx.fillStyle = 'rgba(255,255,255,0.9)';
  ctx.fillText(text, x, y);
}

function drawBadge(ctx, text, x, y) {
  ctx.font = 'bold 35px Inter, sans-serif';
  const metrics = ctx.measureText(text);
  const padding = 25;
  ctx.fillStyle = '#39ff14';
  ctx.fillRect(x - metrics.width / 2 - padding, y - 45, metrics.width + padding * 2, 70);
  ctx.fillStyle = '#000000'; ctx.textAlign = 'center'; ctx.fillText(text, x, y);
}
