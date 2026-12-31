import { CabecalhoGrande } from '../components/ui/CabecalhoGrande.jsx';
import { Doacoes } from '../components/inicio/Doacoes.jsx';

export default function Doacao() {
  return (
    <div className="oui-pagina">
      <CabecalhoGrande titulo="Doação" subtitulo="Contribua com a obra de Deus" largura="max-w-lg" />
      <Doacoes />
    </div>
  );
}
