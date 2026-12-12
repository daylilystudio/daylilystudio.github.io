export default function Footer() {
  return (
    <footer className="bg-ink px-6 py-8 text-center text-sm text-white/50">
      <p>© {new Date().getFullYear()} MingHsuan</p>
      <p className="mt-1">React · Three.js · Motion · Tailwind CSS · Firebase</p>
    </footer>
  );
}
