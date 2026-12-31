import { Smartphone } from 'lucide-react';

/**
 * Aparece só com o celular deitado (regra .aviso-paisagem em globals.css),
 * pedindo para voltar à posição vertical.
 */
export function AvisoPaisagem() {
  return (
    <div
      className="aviso-paisagem fixed inset-0 flex-col items-center justify-center gap-3 bg-[var(--oui-fundo)] px-6 text-center"
      style={{ zIndex: 2147483646 }}
    >
      <Smartphone className="h-12 w-12 text-[var(--oui-texto)]" aria-hidden />
      <p className="text-lg font-semibold text-[var(--oui-texto)]">Gire o celular</p>
      <p className="text-sm text-[var(--oui-texto-2)]">O app da AD Belém Jales funciona na posição vertical.</p>
    </div>
  );
}
