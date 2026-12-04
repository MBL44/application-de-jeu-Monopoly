const applications = [
  ["Hub MONOPOLY", "NEXT_PUBLIC_HUB_URL"],
  ["MONOPOLY Banque", "NEXT_PUBLIC_BANQUE_URL"],
  ["MONOPOLY Voyages", "NEXT_PUBLIC_VOYAGES_URL"],
  ["Déclaration de monopole", "NEXT_PUBLIC_DECLARATION_URL"],
  ["MONOPOLY Pay", "NEXT_PUBLIC_PAY_URL"],
  ["MONOPOLY Parties", "NEXT_PUBLIC_PARTIES_URL"],
];

export default function Home() {
  return (
    <main style={{ maxWidth: 760, margin: "10vh auto", padding: 24, fontFamily: "Arial, sans-serif", color: "#28352d" }}>
      <p style={{ color: "#648072", letterSpacing: ".12em", fontSize: 12 }}>JEU DE SOCIÉTÉ · ÉCOSYSTÈME MODULAIRE</p>
      <h1>MONOPOLY</h1>
      <p>Les applications sont déployées séparément. Configurez les URL publiques dans les variables d’environnement Netlify.</p>
      <ul style={{ display: "grid", gap: 12, paddingLeft: 20 }}>
        {applications.map(([name, key]) => {
          const href = process.env[key];
          return <li key={key}>{href ? <a href={href}>{name} ↗</a> : <span>{name} · URL non configurée</span>}</li>;
        })}
      </ul>
    </main>
  );
}
