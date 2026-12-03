import "./css/Servicos.css";
import { useNavigate } from "react-router-dom";
import ServicoAccordion from "../components/ServicoAccordion";
import NavbarIndex from "../components/NavbarSing"
import { useEffect, useState } from "react";
import { l_servicos } from "../services/servicos";
import type { Servico } from "../type/servicos";
import BotaoInstalarPWA from "../components/BotaoInstalarPWA";

export default function Servicos() {

    const navigate = useNavigate();
    
    const [servicos, setServicos] = useState<Servico[]>([]);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState("");
    
    useEffect(() => {
  
          l_servicos()
              .then((result) => {
                 if(result.status){
                setServicos(result.dados)
                 }
              })
              .catch((error) => setErro(error.message))
              .finally(() => setCarregando(false));
  
      }, []);

      const formatarMoeda = (numero: number): string => {
      return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL',
      }).format(numero);
    };

      if (carregando) return <p>Carregando serviços...</p>;
  
      if (erro) return <p>{erro}</p>;

  const selecionarServico = (id:number, nome:string) => {
    navigate("/agendamento", {
      state: {
        servicoId: id,
        servicoNome: nome,
      },
    });
  };

  return (
     <>
       <BotaoInstalarPWA />
        <NavbarIndex isLoggedIn={false} />
    
    <div className="servicos-container">
      <div className="servicos-header">
        <h1>Escolha seu Serviço</h1>
        <p>Selecione o serviço desejado para continuar</p>
      </div>

      <div className="servicos-grid">
        {servicos.map((servico) => (
          <div key={servico.id} className="servico-card">
            <h2>{servico.nome}</h2>

            <div className="servico-info">
               <span>{formatarMoeda(servico.preco)}</span>
              <span> {servico.duracao_minutos} minutos </span>
            </div>

            <button
              onClick={() =>
                selecionarServico(servico.id, servico.nome)
              }
             >
              Selecionar
            </button>
             <ServicoAccordion servico={servico}  />
          </div>
        ))}
      </div>
    </div>
    </>
  );
  
}