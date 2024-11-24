export type Reference = {
    images: Array<{ imgSrc: string, imgAlt: string }>;
    projectName: string;
    description?: string;
    location: string;
    services: Array<{ title: string }>;
    bulletPoints?: Array<{ title: string }>;
};
