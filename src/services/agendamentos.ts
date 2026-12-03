
import { apiPost } from "./api";

import type {
  DadosAgendamento,
  CriarAgendamentoDTO,
} from "../type/agendamento";

export interface RespostaAgendamento {
  sucesso: boolean;
  message: string;
  erro?: string;
  booking_id?: number;
}

// Serviço utilizado pelo DadosCliente.tsx
export function criarAgendamento(
  dados: DadosAgendamento
): Promise<RespostaAgendamento> {
  return apiPost<RespostaAgendamento>(
    "/agendamentos",
    dados
  );
}

// Serviço utilizado pelo FormularioAgendamento.tsx
export function criarAgendamentoDTO(
  dados: CriarAgendamentoDTO
): Promise<RespostaAgendamento> {
  return apiPost<RespostaAgendamento>(
    "/agendamentos",
    dados
  );
}
