import { Button } from "@/components/ui/button.tsx";
import { FaLongArrowAltRight } from "react-icons/fa";
import { useMediaQuery } from "react-responsive";
import { NavLink } from "react-router";

const phone = "+5561998396923";
const message = "Mega ultra mensagem de teste.";

export function ContactButton() {
    const isMobile = useMediaQuery({ maxWidth: 1023 });

    return isMobile ? (
        <Button
            render={<a href={`sms:${phone}?body=${encodeURIComponent(message)}`} />}
            className="cursor-pointer shadow-md shadow-brand-700" size="lg"
            nativeButton={false}
        >
            Get a Free Estimate
            <FaLongArrowAltRight/>
        </Button>
    ) : (
        <NavLink to="/contact">
            <Button
                className="cursor-pointer shadow-md shadow-brand-700" size="lg"
            >
                Get a Free Estimate
                <FaLongArrowAltRight/>
            </Button>
        </NavLink>
    );
}
