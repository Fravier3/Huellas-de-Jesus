/* Camera timing for the animated route; targets are computed by the map. */
function camaraEnMarcha(start, wide, end, phase) {
  const t = Math.min(1, Math.max(0, Number(phase) || 0));
  if (t === 0) return {x: start.x, y: start.y, s: start.s};
  if (t === 1) return {x: end.x, y: end.y, s: end.s};
  if (t >= .24 && t <= .68) return {x: wide.x, y: wide.y, s: wide.s};

  const leaving = t < .24;
  const from = leaving ? start : wide;
  const to = leaving ? wide : end;
  const leg = leaving ? t / .24 : (t - .68) / .32;
  const ease = leg * leg * leg * (10 + leg * (-15 + 6 * leg));
  return {
    x: from.x + (to.x - from.x) * ease,
    y: from.y + (to.y - from.y) * ease,
    s: Math.exp(Math.log(from.s) + (Math.log(to.s) - Math.log(from.s)) * ease)
  };
}

function avanceEnMarcha(phase) {
  const t = Math.min(1, Math.max(0, Number(phase) || 0));
  return t * t * (3 - 2 * t);
}
