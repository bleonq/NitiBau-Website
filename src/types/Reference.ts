export type Reference = {
    imgSrc: string;
    imgAlt: string;
    projectName: string;
    description?: string;
    location: string;
    services: Array<{ title: string }>;
    bulletPoints?: Array<{ title: string }>;
};
