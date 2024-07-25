export type Blog = {
    param: string;
    intro: {
        title: string;
        text: string;
        imgSrc: string;
        imgAlt: string;
    };
    mainContent: {
        title?: string;
        subTopic: {
            title: string;
            text: string;
        }[];
    }[];
    conclusion: {
        text: string;
    };
};
