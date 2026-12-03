
import { useEffect, useState } from "react";

interface EventoInstalacao extends Event {
    prompt: () => Promise<void>;
    userChoice: Promise<{
        outcome: "accepted" | "dismissed";
    }>;
}

export default function BotaoInstalarPWA() {

    const [eventoInstalacao, setEventoInstalacao] =
        useState<EventoInstalacao | null>(null);

    const [instalado, setInstalado] = useState(false);

    useEffect(() => {

        const verificarInstalacao = () => {
            const standalone = window.matchMedia(
                "(display-mode: standalone)"
            ).matches;

            const iosStandalone =
                "standalone" in navigator &&
                (navigator as Navigator & { standalone?: boolean }).standalone;

            if (standalone || iosStandalone) {
                setInstalado(true);
            }
        };

        verificarInstalacao();

        const capturarEvento = (evento: Event) => {
            evento.preventDefault();

            setEventoInstalacao(evento as EventoInstalacao);
        };

        const instalacaoConcluida = () => {
            setInstalado(true);
            setEventoInstalacao(null);
        };

        window.addEventListener(
            "beforeinstallprompt",
            capturarEvento
        );

        window.addEventListener(
            "appinstalled",
            instalacaoConcluida
        );

        return () => {
            window.removeEventListener(
                "beforeinstallprompt",
                capturarEvento
            );

            window.removeEventListener(
                "appinstalled",
                instalacaoConcluida
            );
        };

    }, []);

    const instalarAplicativo = async () => {

        if (!eventoInstalacao) {
            return;
        }

        await eventoInstalacao.prompt();

        const resultado = await eventoInstalacao.userChoice;

        if (resultado.outcome === "accepted") {
            setInstalado(true);
        }

        setEventoInstalacao(null);
    };

    if (instalado || !eventoInstalacao) {
        return null;
    }

    return (
        <button
            type="button"
            className="btn-instalar-pwa"
            onClick={instalarAplicativo}
        >
            Instalar aplicativo
        </button>
    );
}
