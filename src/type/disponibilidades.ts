export interface HorarioDisponivel {
    inicio: string;
    fim: string;
    hora_inicio: string;
    hora_fim: string;
}

export interface DisponibilidadeResponse {
    status: boolean;
    sucesso: boolean;
    mensagem: string;
    dados: HorarioDisponivel[];
    duracao_minutos: number;
    preco: string;
}