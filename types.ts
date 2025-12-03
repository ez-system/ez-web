export interface Product {
    id: number;
    title: string;
    description: string;
    image: string;
    price: string;
    link: string;
}

export interface Testimonial {
    id: number;
    name: string;
    role: string;
    comment: string;
    avatar: string;
}

export interface NavItem {
    label: string;
    href: string;
}

export type AppMode = 'ecosystem' | 'ezplan' | 'ezscale';