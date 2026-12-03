import "./css/Clientes.css";
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { criarAgendamento } from "../services/agendamentos";
import type { DadosAgendamento } from "../type/agendamento";





export default function DadosCliente() {
    const location = useLocation();
    const navigate = useNavigate();

    const dados = location.state as DadosAgendamento | null;

    const [cliente, setNome] = useState("");
    const [telefone, setTelefone] = useState("");
    const [email, setEmail] = useState("");
    const [carregando, setCarregando] = useState(false);
    const [erro, setErro] = useState("");
    const [mensagemSucesso, setMensagemSucesso] = useState("");
    const [agendamentoCriado, setAgendamentoCriado] = useState(false);

    if (!dados) {
        return (
            <div>
                <p>Dados do agendamento não encontrados.</p>
                <button onClick={() => navigate("/")}>
                    Voltar
                </button>
            </div>
        );
    }

   const confirmarAgendamento = async () => {

    setErro("");
    setMensagemSucesso("");

    if (!cliente.trim()) {
        setErro("Nome do cliente não informado.");
        return;
    }

    if (!telefone.trim()) {
        setErro("Telefone do cliente não informado.");
        return;
    }

    const telefoneLimpo = telefone.replace(/\D/g, "");

if (!/^\d{11}$/.test(telefoneLimpo)) {
    setErro("Telefone inválido. Informe o DDD e um celular com 9 dígitos. Exemplo: (19) 99710-1711.");
    return;
}
    if (agendamentoCriado || carregando) {
        return;
    }

    setCarregando(true);

    const dadosParaEnviar = {
        servico_id: dados.servico_id,
        servicoNome: dados.servicoNome,
        horario: dados.horario,
        inicio: dados.horario.inicio,
        profissional_id: dados.profissional_id,
        profissionalNome: dados.profissionalNome,
        data: dados.data,
        cliente: {
            nome: cliente,
            email,
            telefone
        }
    } as unknown as DadosAgendamento;

    try {

        const result = await criarAgendamento(dadosParaEnviar);

        if (result.sucesso) {

            setMensagemSucesso(
                result.message || "Agendamento realizado com sucesso!"
            );

            setAgendamentoCriado(true);

        } else {

            setErro(
                result.erro || "Não foi possível realizar o agendamento."
            );

        }

    } catch (error) {

        setErro(
            error instanceof Error
                ? error.message
                : "Erro ao realizar o agendamento. Tente novamente."
        );

    } finally {

        setCarregando(false);

    }
};


    return (
        <div className="dados-cliente-container">
            <h1>Confirme seus dados</h1>

            <div className="resumo-agendamento">
                <h3>Resumo do agendamento</h3>

                <p>Serviço: {dados.servicoNome}</p>
                <p>Profissional: {dados.profissionalNome}</p>
                <p>Data: {dados.data}</p>
                <p>Horário: {dados.horario.hora_inicio}</p>
            </div>

            <div className="form-cliente">
                <h3>Seus dados</h3>
                {mensagemSucesso && (
    <div className="mensagem-sucesso">
        {mensagemSucesso}
    </div>
)}

{erro && (
    <div className="mensagem-erro">
        {erro}
    </div>
)}

                <label>Nome completo</label>
                <input
                    type="text"
                    value={cliente}
                    onChange={(e) => setNome(e.target.value)}
                />

                <label>Telefone</label>
                <input
                    type="tel"
                    value={telefone}
                    onChange={(e) => setTelefone(e.target.value)}
                />

                <label>E-mail</label>
                <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />
                <div className="botoes-acoes">
                    <button
                        type="button"
                        className="btn-voltar"
                        onClick={() => navigate("/agendamento", {
                            state: {
                                servicoId: dados.servico_id,
                                servicoNome: dados.profissional_id
                            }
                        })}
                    >
                        Voltar
                    </button>

                  <button
    type="button"
    className="btn-confirmar"
    onClick={confirmarAgendamento}
    disabled={carregando || agendamentoCriado}
>
    {carregando
        ? "Realizando agendamento..."
        : agendamentoCriado
            ? "Agendamento confirmado"
            : "Confirmar agendamento"}
</button>
                </div>
            </div>
        </div>
    );
}
