import { Reference } from '@/types/Reference';

export const REFERENCES_DATA: Reference[] = [
    {
        imgSrc: '/images/references/r_1.png',
        imgAlt: 'niti-bau-referenz_01',
        projectName: 'Einfamilienhaus',
        location: 'Gütersloh',
        services: [
            { title: 'Stahlbetonarbeiten' },
            { title: 'Robau und Mauerarbeiten' },
        ],
    },
    {
        imgSrc: '/images/references/r_2.png',
        imgAlt: 'niti-bau-referenz_01',
        projectName: 'Industriehalle an der Augustdorferstraße',
        location: '⁠Schloß Holte Stukenbrock',
        services: [
            { title: 'Rohbauarbeiten' },
            { title: 'Maurer - Stahlbetonbauarbeiten' },
        ],
    },
    {
        imgSrc: '/images/references/r_3.png',
        imgAlt: 'example-reference',
        projectName: '21 Wohneinheiten in Gellershagen, Bielefeld',
        description:
            'Hier entstanden innerhalb von 3 Bauphasen 21 Wohneiheiten aufgeteilt in 4 zwei Familienhäuser, einem Unterkellerten 8 Familienhaus mit Tiefgarage, sowie einem 3 Familienhaus.',
        location: 'Bielefeld',
        services: [{
            title: 'Rohbauarbeiten'
        }, { title: 'Maurer - Stahlbetonbauarbeiten' }],
    },
    {
        imgSrc: '/images/references/r_4.png',
        imgAlt: 'example-reference',
        projectName: 'Gebäude Komplex mit 16 Wohneinheiten an der Wollinerstraße',
        location: 'Steinhagen',
        services: [{ title: 'Robau' }, { title: 'Maurer - und Stahlbetobauarbeiten' }, { title: 'Verblendmauerwerksarbeiten' }],
    },
    {
        imgSrc: '/images/references/r_5.png',
        imgAlt: 'example-reference',
        projectName: 'Wohnanlage mit 2 Stöckiger Ladenfläche',
        location: 'Im Herzen der Gütersloher Innenstadt',
        services: [{ title: 'Innenraum- Grunderneuerung mit erhaltener Außenhülle' }, { title: 'Kleinere Abrissarbeiten' }, { title: 'Grunderneuerung der Gesamten Beton - und Mauerwerkspositionen' }],
    },
];
