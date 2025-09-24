'use client';

import { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {JSX} from "react";

interface ButtonLinkProps {
    title: string;
    url: string;
    icon: IconDefinition;
}

const ButtonLink = ({ title, url, icon }: ButtonLinkProps): JSX.Element => {
    return (
        <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex w-full max-w-md items-center justify-center space-x-3 rounded-lg bg-[#940303] px-6 py-4 text-lg font-semibold text-white shadow-md transition-transform duration-200 ease-in-out hover:scale-105 hover:bg-[#7d0202] focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 cursor-pointer"
        >
            <FontAwesomeIcon icon={icon} className="h-6 w-6" />
            <span>{title}</span>
        </a>
    );
};

export default ButtonLink;