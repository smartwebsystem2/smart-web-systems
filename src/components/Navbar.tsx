export default function Navbar() {
  return (
    <nav className="bg-slate-950 text-white px-8 py-4 flex justify-between items-center">
      <h1 className="text-2xl font-bold text-cyan-400">
        Smart Web Systems
      </h1>

      <ul className="flex gap-6">
        <li><a href="/">Home</a></li>
        <li><a href="#services">Services</a></li>
        <li><a href="#portfolio">Portfolio</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
    </nav>
  );
}