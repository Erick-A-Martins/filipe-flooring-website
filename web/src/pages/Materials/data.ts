import { MdOutlineWaterDrop } from "react-icons/md";
import { AiOutlineSafety } from "react-icons/ai";
import { LuDroplets, LuLeaf, LuPawPrint, LuSparkles, LuWrench } from "react-icons/lu";
import { RiDiamondLine } from "react-icons/ri";
import { TbHomeCheck } from "react-icons/tb";

export const features = [
    {
        id: 1,
        titleKey: "materials.featureWaterproof",
        descriptionKey: "materials.featureWaterproofDescription",
        icon: MdOutlineWaterDrop,
    },
    {
        id: 2,
        titleKey: "materials.featureDurable",
        descriptionKey: "materials.featureDurableDescription",
        icon: AiOutlineSafety,
    },
    {
        id: 3,
        titleKey: "materials.featureClean",
        descriptionKey: "materials.featureCleanDescription",
        icon: LuSparkles,
    },
    {
        id: 4,
        titleKey: "materials.featureInstall",
        descriptionKey: "materials.featureInstallDescription",
        icon: LuWrench,
    },
];

export const lvpBenefits = [
    {
        id: 1,
        icon: RiDiamondLine,
        titleKey: "materials.benefitModern",
        descriptionKey: "materials.benefitModernDescription",
    },
    {
        id: 2,
        icon: LuDroplets,
        titleKey: "materials.benefitMoisture",
        descriptionKey: "materials.benefitMoistureDescription",
    },
    {
        id: 3,
        icon: LuPawPrint,
        titleKey: "materials.benefitPets",
        descriptionKey: "materials.benefitPetsDescription",
    },
    {
        id: 4,
        icon: LuLeaf,
        titleKey: "materials.benefitMaintenance",
        descriptionKey: "materials.benefitMaintenanceDescription",
    },
    {
        id: 5,
        icon: TbHomeCheck,
        titleKey: "materials.benefitSpaces",
        descriptionKey: "materials.benefitSpacesDescription",
    },
];
