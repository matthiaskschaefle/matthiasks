import { useEffect, useState } from "react";

// As duas cidades da minha história: onde moro e de onde vim.
const CITIES = [
  { name: "Berlin", short: "BER", zone: "Europe/Berlin" },
  { name: "São Paulo", short: "SAO", zone: "America/Sao_Paulo" },
];
const SWAP_MS = 4000;

const timeIn = (zone, date) =>
  new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: zone,
  }).format(date);

/**
 * Relógio do header: Berlim e São Paulo se revezam a cada 4 segundos. A face que
 * sai gira para cima e some, a que entra gira de baixo. Cada face anima sozinha,
 * em 2D com perspective() no próprio transform: o header tem backdrop-filter, que
 * no Safari achata o 3D (preserve-3d) e deixava as duas faces sobrepostas.
 * Com reduced motion a troca é um fade curto.
 * Leitores de tela recebem as duas horas de uma vez, sem a troca.
 */
export default function HeaderClock() {
  const [now, setNow] = useState(() => new Date());
  const [flipped, setFlipped] = useState(false);
  const [swapped, setSwapped] = useState(false);

  useEffect(() => {
    // Acerta no começo de cada minuto, depois segue de minuto em minuto.
    let interval;
    const first = setTimeout(
      () => {
        setNow(new Date());
        interval = setInterval(() => setNow(new Date()), 60000);
      },
      60000 - (Date.now() % 60000) + 50,
    );
    return () => {
      clearTimeout(first);
      clearInterval(interval);
    };
  }, []);

  useEffect(() => {
    const id = setInterval(() => {
      setSwapped(true);
      setFlipped((f) => !f);
    }, SWAP_MS);
    return () => clearInterval(id);
  }, []);

  const [front, back] = CITIES.map((c) => ({ ...c, time: timeIn(c.zone, now) }));
  const label = `${front.name} ${front.time}, ${back.name} ${back.time}`;

  const face = (c, active) => (
    <span
      className={`header-clock__face ${active ? "is-in" : "is-out"}`}
      aria-hidden="true"
      key={c.zone}
    >
      <span className="header-clock__city">
        <span className="header-clock__long">{c.name}</span>
        <span className="header-clock__short">{c.short}</span>
      </span>
      <time className="header-clock__time">{c.time}</time>
    </span>
  );

  return (
    <p className="header-clock" role="img" aria-label={label} title={label}>
      <span className={`header-clock__card${swapped ? " is-live" : ""}`}>
        {face(front, !flipped)}
        {face(back, flipped)}
      </span>
    </p>
  );
}
