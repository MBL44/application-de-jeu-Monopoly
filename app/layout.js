export const metadata = {
  title: "MONOPOLY · Hub",
  description: "Applications de jeu MONOPOLY.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <head>
        <script dangerouslySetInnerHTML={{ __html: "window.MONOPOLY_API_MODE = 'polling';" }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
