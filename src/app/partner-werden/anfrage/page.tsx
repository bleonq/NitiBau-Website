"use client";

import Container from '@/components/ui/Container';
import Section from '@/components/ui/Section';
import React, { useEffect } from "react";

export default function Page() {
    useEffect(() => {
        if (typeof window !== "undefined") {
            // Create a script element
            const script = document.createElement("script");

            // Set the attributes for the script tag
            script.async = true;
            script.src = "//embed.typeform.com/next/embed.js";

            // Append the script to the body of the document
            document.body.appendChild(script);

            // Clean up function to remove the script when the component unmounts
            return () => {
                document.body.removeChild(script);
            };
        }
    }, [])
    return <Section>
        <Container className='pt-20'>
            <>
                <div
                    data-tf-live="01JE0YGMRSX7DGN8HM5K98T1CH"
                    data-tf-opacity="100"
                    data-tf-iframe-props="title=Requirements Determination"
                    data-tf-transitive-search-params
                    data-tf-medium="snippet"
                    style={{ width: "100%", height: "600px" }}
                />
            </>

        </Container>
    </Section>
}