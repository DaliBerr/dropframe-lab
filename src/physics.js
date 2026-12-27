/* Closed-form, SI units. No integrator or browser clock enters the model. */
const Flight = (() => {
  const g = 10; // explicit classroom approximation
  const trials = [
    { v: 20, h: 45, a: 0 },
    { v: 20, h: 45, a: -4 },
    { v: 18, h: 80, a: 0, boat: 80, u: 6 },
    { v: 22, h: 45, a: 0, boat: 85, u: -2 },
    { v: 16, h: 20, a: 0, boat: 74, u: 4 },
    { v: 24, h: 45, a: 0, boat: 87, u: 5 },
    { v: 17, h: 80, a: 0, boat: 96, u: -3 },
    { v: 19, h: 20, a: 0, boat: 69, u: -4 },
  ].map(Object.freeze);
  function time(q) { return Math.sqrt(2 * q.h / g); }
  function at(q, launch, elapsed) {
    const t = Math.min(time(q), Math.max(0, elapsed));
    const x = launch + q.v * t;
    return {
      t, x, y: Math.max(0, q.h - g * t * t / 2),
      plane: x + q.a * t * t / 2, planeSpeed: q.v + q.a * t,
      boat: q.boat == null ? null : q.boat + q.u * t,
    };
  }
  function result(q, guess) {
    const rescue = q.boat != null;
    const landing = at(q, rescue ? guess : 0, time(q));
    const answer = rescue ? landing.boat - q.v * landing.t : landing.x;
    const error = guess - answer;
    return { ...landing, answer, error, hit: Math.abs(error) <= 2 };
  }
  // Coordinates from the plane at this instant. A whole Earth-fixed object
  // (the pin, the boat, or a kilometre post) is translated at render time.
  function relative(state) { return state.x - state.plane; }
  function diagnose(q, guess) {
    const r = result(q, guess);
    if (r.hit) return 'hit';
    if (q.boat != null) {
      if (Math.abs(guess - (q.boat - q.v * r.t)) <= 2) return 'stillBoat';
      return r.error < 0 ? 'undershoot' : 'overshoot';
    }
    if (Math.abs(guess) <= 2) return 'vertical';
    if (q.a && Math.abs(guess - r.plane) <= 2) return 'tied';
    if (guess < 0) return 'backwards';
    return r.error < 0 ? 'short' : 'long';
  }
  return Object.freeze({ g, trials: Object.freeze(trials), at, time, result, relative, diagnose });
})();
if (typeof module !== 'undefined') module.exports = Flight;
