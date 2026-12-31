export function Footer() {
  return (
    <footer className="px-6 pb-6 pt-2">
      <p className="mx-auto max-w-3xl text-center text-xs text-[var(--oui-texto-2)]">
        © {Math.max(2027, new Date().getFullYear())} AD Belém Jales · Desenvolvido por Everton Torteli
      </p>
    </footer>
  );
}
