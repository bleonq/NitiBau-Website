import { ConstructionIcon, HammerIcon, WorkflowIcon } from 'lucide-react';

export const SERVICES_DATA = [
    {
        title: 'Bauwerksarten',
        icon: <ConstructionIcon size={32} />,
        bulletPoints: [
            {
                text: 'Neubau von Ein- und Mehrfamilienhäusern mit modernem Design.',
            },
            {
                text: 'Bau von Gewerbehallen und Bürogebäuden, maßgeschneidert für geschäftliche Anforderungen.',
            },
            {
                text: 'Anbauten an bestehenden Bauwerken für nahtlose Integration.',
            },
        ],
    },
    {
        title: 'Rohbaurbeiten im Maurerhandwerk',
        icon: <HammerIcon size={32} />,
        bulletPoints: [
            { text: 'Umfassende Expertise in Beton- und Rohbauarbeiten.' },
            {
                text: 'Präzise Innen- und Außenputzarbeiten für ästhetische Optik und Isolierung.',
            },
            {
                text: 'Verblendmauerwerksarbeiten für individuelle und ansprechende Bauvorhaben.',
            },
            {
                text: 'Sanierungs- und Kernsanierungsarbeiten zur Wiederherstellung und Modernisierung.',
            },
        ],
    },
    {
        title: 'Bauleitung und Kooperationen',
        icon: <WorkflowIcon size={32} />,
        bulletPoints: [
            {
                text: 'Langjährige Erfahrung und starke Kooperationen ermöglichen die Übernahme der Bauleitung und sämtlicher damit verbundener Tätigkeiten.',
            },
        ],
    },
];
