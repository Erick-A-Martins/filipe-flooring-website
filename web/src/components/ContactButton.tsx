import { Button } from "@/components/ui/button";
import { FaLongArrowAltRight } from "react-icons/fa";
import { useMediaQuery } from "react-responsive";
import { NavLink } from "react-router";
import { useTranslation } from "react-i18next";

const phone = "+14044828112";

export function ContactButton() {
    const isMobile = useMediaQuery({ maxWidth: 1023 });
    const { t } = useTranslation();
    const message = t("contactButton.smsBody");

    return isMobile ? (
        <Button
            render={<a href={`sms:${phone}?body=${encodeURIComponent(message)}`} />}
            className="cursor-pointer shadow-md shadow-brand-700" size="lg"
            nativeButton={false}
        >
            {t("contactButton.textUs")}
            <FaLongArrowAltRight/>
        </Button>
    ) : (
        <Button
            className="cursor-pointer shadow-md shadow-brand-700" size="lg"
            render={<NavLink to="/contact"/>}
            nativeButton={false}
        >
            {t("contactButton.requestEstimate")}
            <FaLongArrowAltRight/>
        </Button>
    );
}
