import { NavLink } from "react-router";

export function Header() {
    return (
        <nav aria-label="Main navigation">
            <NavLink to="/services">Services</NavLink>
            <NavLink to="/our-materials">Gallery</NavLink>
            <NavLink to="/contact">Contact</NavLink>
        </nav>
    );
}
