import { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import {faWhatsapp, faInstagram, faChrome, faTiktok, faXTwitter} from '@fortawesome/free-brands-svg-icons';

export interface SocialLink {
    id: number;
    title: string;
    url: string;
    icon: IconDefinition;
}

export const socialLinks: SocialLink[] = [
    {
        id: 1,
        title: 'WhatsApp Order',
        url: 'https://api.whatsapp.com/send?phone=6285157413383&text=Halo,%20saya%20mau%20pesan',
        icon: faWhatsapp,
    },
    {
        id: 2,
        title: 'Instagram',
        url: 'https://www.instagram.com/sajikitchen/',
        icon: faInstagram,
    },
    {
        id: 3,
        title: 'Twitter / X',
        url: 'https://x.com/sajikitchenid',
        icon: faXTwitter,
    },
    {
        id: 4,
        title: 'Tiktok',
        url: 'https://www.tiktok.com/@sajikitchen',
        icon: faTiktok,
    },
    {
        id: 5,
        title: 'Official Website',
        url: 'https://saji-kitchen.vercel.app/',
        icon: faChrome,
    },
];