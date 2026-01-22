


export type HeaderLinkText = "Inicio" | "Productos" | "Servicios" | "Nosotros" | "Contacto"

export interface HeaderLink {
    link: HeaderLinkText,
    is_active: boolean
}