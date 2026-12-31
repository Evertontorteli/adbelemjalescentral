import { useState } from 'react';
import { IconeColorido } from '../ui/IconeColorido.jsx';
import { Copy, Check, Building2, ChevronDown } from 'lucide-react';

const QRCODE_PIX_SRC = '/static/qrcode_pix.png';

const PIX_RECEBEDOR = 'AD Belém Jales';
const PIX_KEY_CNPJ = '53.218.798/0001-09';
// Código "PIX copia e cola" lido do QR Code em static/qrcode_pix.png (sem valor definido: a pessoa digita no banco)
const PIX_COPIA_E_COLA =
  '00020126360014BR.GOV.BCB.PIX0114532187980001095204000053039865802BR5914AD BELEM JALES6005Jales62070503***6304270F';

const BANCO_NOME = 'Itaú';
const BANCO_CODIGO = '341';
const BANCO_AGENCIA = '0614';
const BANCO_CONTA = '27620-2';

const CARD_CLASS = 'oui-bloco';

async function copiarTexto(texto) {
  try {
    await navigator.clipboard.writeText(texto);
    return true;
  } catch {
    // Alguns navegadores (ou o app instalado) bloqueiam a área de transferência: tenta o método antigo
    const campo = document.createElement('textarea');
    campo.value = texto;
    campo.setAttribute('readonly', '');
    campo.style.position = 'fixed';
    campo.style.opacity = '0';
    document.body.appendChild(campo);
    campo.select();
    const ok = document.execCommand('copy');
    campo.remove();
    return ok;
  }
}

/** Botão que copia um texto e mostra "Copiado!" por 2 segundos. */
function BotaoCopiar({ texto, rotulo, variante = 'secundario', className = '' }) {
  const [estado, setEstado] = useState('parado');

  const copiar = async () => {
    setEstado((await copiarTexto(texto)) ? 'copiado' : 'erro');
    setTimeout(() => setEstado('parado'), 2000);
  };

  const estilos = {
    primario: 'w-full min-h-12 justify-center rounded-full bg-[var(--oui-destaque)] px-5 text-base font-semibold text-white hover:bg-[var(--oui-destaque-escuro)]',
    secundario: 'w-full min-h-11 justify-center rounded-full bg-[#e9e9ee] px-5 text-sm font-medium text-[var(--oui-texto)] hover:bg-[#e1e1e7]',
    icone: 'h-11 w-11 shrink-0 justify-center rounded-full text-[var(--oui-texto)] hover:bg-gray-100',
  };

  const Icone = estado === 'copiado' ? Check : Copy;
  const mensagem = estado === 'copiado' ? 'Copiado!' : estado === 'erro' ? 'Não foi possível copiar' : rotulo;

  return (
    <button
      type="button"
      onClick={copiar}
      className={`inline-flex items-center gap-2 transition-colors active:scale-[0.98] ${estilos[variante]} ${className}`}
      aria-label={variante === 'icone' ? rotulo : undefined}
    >
      <Icone className={variante === 'primario' ? 'h-5 w-5' : 'h-4 w-4'} aria-hidden />
      {variante !== 'icone' && mensagem}
      <span className="sr-only" aria-live="polite">{estado === 'copiado' ? 'Copiado' : ''}</span>
    </button>
  );
}

function CartaoPix() {
  const [qrErro, setQrErro] = useState(false);

  return (
    <section aria-labelledby="titulo-pix" className={`${CARD_CLASS} p-5`}>
      <div className="text-center">
        <h2 id="titulo-pix" className="text-lg font-bold text-[var(--oui-texto)]">PIX</h2>
        <p className="text-sm text-[var(--oui-texto-2)]">Recebedor: {PIX_RECEBEDOR}</p>
        <p className="text-sm text-[var(--oui-texto-2)]">Chave CNPJ: <span className="font-semibold text-[var(--oui-texto)]">{PIX_KEY_CNPJ}</span></p>
      </div>

      <div className="mt-4 flex flex-col items-center">
        {qrErro ? (
          <p className="py-6 text-sm text-[var(--oui-texto-2)]">QR Code indisponível. Use o código ou a chave abaixo.</p>
        ) : (
          <img
            src={QRCODE_PIX_SRC}
            alt="QR Code do PIX da AD Belém Jales"
            className="h-56 w-56 rounded-[1.25rem] border border-[var(--oui-divisor)] bg-white object-contain p-2"
            onError={() => setQrErro(true)}
          />
        )}
        <p className="mt-2 text-xs text-[var(--oui-texto-2)]">Escaneie com a câmera do app do banco</p>
      </div>

      <div className="mt-5 flex flex-col gap-3 border-t border-[var(--oui-divisor)] pt-5">
        <BotaoCopiar texto={PIX_COPIA_E_COLA} rotulo="Copiar código PIX" variante="primario" />
        <p className="text-center text-xs leading-relaxed text-[var(--oui-texto-2)]">
          Ou no app do banco, escolha <strong>PIX Copia e Cola</strong>, cole o código e digite o valor.
        </p>
        <BotaoCopiar texto={PIX_KEY_CNPJ.replace(/\D/g, '')} rotulo="Copiar chave CNPJ" />
      </div>
    </section>
  );
}

function LinhaDado({ rotulo, valor }) {
  return (
    <div className="flex items-center justify-between gap-3 py-1">
      <div>
        <dt className="text-xs uppercase tracking-wider text-[var(--oui-texto-2)]">{rotulo}</dt>
        <dd className="text-lg font-semibold text-[var(--oui-texto)]">{valor}</dd>
      </div>
      <BotaoCopiar texto={valor} rotulo={`Copiar ${rotulo.toLowerCase()}`} variante="icone" />
    </div>
  );
}

/** Transferência é pouco usada: fica recolhida embaixo do PIX. */
function CartaoBanco() {
  const [aberto, setAberto] = useState(false);

  return (
    <section aria-labelledby="titulo-banco" className={`${CARD_CLASS} px-5 py-1`}>
      <h2 id="titulo-banco">
        <button
          type="button"
          onClick={() => setAberto((v) => !v)}
          aria-expanded={aberto}
          aria-controls="dados-banco"
          className="flex min-h-16 w-full items-center gap-4 text-left text-[var(--oui-texto)]"
        >
          <IconeColorido Icon={Building2} cor="laranja" />
          <span className="flex-1">
            <span className="block text-base font-semibold">Transferência bancária</span>
            <span className="block text-sm font-normal text-[var(--oui-texto-2)]">Banco {BANCO_NOME} ({BANCO_CODIGO})</span>
          </span>
          <ChevronDown className={`h-5 w-5 shrink-0 transition-transform ${aberto ? 'rotate-180' : ''}`} aria-hidden />
        </button>
      </h2>
      <div id="dados-banco" hidden={!aberto} className="pb-4">
        <dl className="divide-y divide-[var(--oui-divisor)] border-t border-[var(--oui-divisor)]">
          <LinhaDado rotulo="Agência" valor={BANCO_AGENCIA} />
          <LinhaDado rotulo="Conta" valor={BANCO_CONTA} />
        </dl>
        <BotaoCopiar
          texto={`Banco: ${BANCO_NOME} (${BANCO_CODIGO})\nAgência: ${BANCO_AGENCIA}\nConta: ${BANCO_CONTA}`}
          rotulo="Copiar todos os dados"
          className="mt-3"
        />
      </div>
    </section>
  );
}

export function Doacoes() {
  return (
    <div id="doacoes" className="mx-auto max-w-4xl px-4">
      <div className="mx-auto flex max-w-lg flex-col gap-4">
        <CartaoPix />
        <CartaoBanco />
      </div>

      <figure className="mx-auto mt-8 max-w-2xl px-2 text-center">
        <blockquote className="text-sm italic leading-relaxed text-[var(--oui-texto-2)] md:text-base">
          “Trazei todos os dízimos à casa do tesouro, para que haja mantimento na minha casa, e depois fazei prova
          de mim nisto, diz o Senhor dos Exércitos.”
        </blockquote>
        <figcaption className="mt-2 text-sm font-semibold text-[var(--oui-texto)]">Malaquias 3:10</figcaption>
      </figure>
    </div>
  );
}
