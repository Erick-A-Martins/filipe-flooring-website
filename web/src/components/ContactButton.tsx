import { Button } from "@/components/ui/button.tsx";
import { FaLongArrowAltRight } from "react-icons/fa";
import { useMediaQuery } from "react-responsive";
import { NavLink } from "react-router";

const phone = "+14044828112";
const message = "Hi, I'd like to request a free flooring estimate.";

export function ContactButton() {
    const isMobile = useMediaQuery({ maxWidth: 1023 });

    return isMobile ? (
        <Button
            render={<a href={`sms:${phone}?body=${encodeURIComponent(message)}`} />}
            className="cursor-pointer shadow-md shadow-brand-700" size="lg"
            nativeButton={false}
        >
            Text Us for a Free Estimate
            <FaLongArrowAltRight/>
        </Button>
    ) : (
        <Button
            className="cursor-pointer shadow-md shadow-brand-700" size="lg"
            render={<NavLink to="/contact"/>}
        >
            Request a Free Estimate
            <FaLongArrowAltRight/>
        </Button>
    );
}
