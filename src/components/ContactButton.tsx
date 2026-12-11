import { Button } from "@/components/ui/button.tsx";
import { FaLongArrowAltRight } from "react-icons/fa";

// const phone = "+5561998396923";
// const message = "Mega ultra mensagem de teste.";

export function ContactButton() {
    return (
        // USAR COMPONENTE PARA SMS QUANDO TELA DE CELULAR OU TABLET E DESKTOP OUTRO MÉTODO DE MENSAGEM
        <Button
            // render={<a href={`sms:${phone}?body=${encodeURIComponent(message)}`} />}
            className="cursor-pointer shadow-md shadow-brand-700" size="lg"
            // nativeButton={false}
        >
            Get a Free Estimate
            <FaLongArrowAltRight/>
        </Button>
    );
}
