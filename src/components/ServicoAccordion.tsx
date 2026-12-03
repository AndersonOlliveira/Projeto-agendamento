
import "../pages/css/Horarios.css";
import Accordion from "react-bootstrap/Accordion";

interface Servico {
  id: number;
  nome: string;
}

type ServicoAccordionProps = {
  servico: Servico;
};

export default function ServicoAccordion({ servico }: ServicoAccordionProps) {
  return (
    <Accordion className="mt-3">
      <Accordion.Item eventKey="0">
        <Accordion.Header>
          Mais informações
        </Accordion.Header>

        <Accordion.Body>
          <p>
            <strong>Serviço:</strong> {servico.nome}
          </p>

          <p>
            Serviço profissional realizado por barbeiros
            especializados.
          </p>
        </Accordion.Body>
      </Accordion.Item>
    </Accordion>
  );
}
