const applications = [
  ["Hub MONOPOLY", "/index.html#hub"],
  ["MONOPOLY Banque", "/apps/banque/index.html"],
  ["MONOPOLY Voyages", "/apps/voyages/index.html"],
  ["Déclaration de monopole", "/apps/declaration/index.html"],
  ["MONOPOLY Pay", "/apps/pay/index.html"],
  ["MONOPOLY Parties", "/apps/parties/index.html"],
];

export default function Home() {
  return (
    <main style={{ maxWidth: 760, margin: "10vh auto", padding: 24, fontFamily: "Arial, sans-serif", color: "#28352d" }}>
      <p style={{ color: "#648072", letterSpacing: ".12em", fontSize: 12 }}>JEU DE SOCIÉTÉ · ÉCOSYSTÈME MODULAIRE</p>
      <h1>MONOPOLY</h1>
      <p>Toutes les applications sont réunies sur ce site. Choisissez celle à ouvrir :</p>
      <ul style={{ display: "grid", gap: 12, paddingLeft: 20 }}>
        {applications.map(([name, href]) => (
          <li key={href}><a href={href}>{name} ↗</a></li>
        ))}
      </ul>
    </main>
  );
}
