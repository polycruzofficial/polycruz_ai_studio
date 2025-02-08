import Link from "next/link";
import React from "react";

interface LinkBtnProps {
    text?: string;
    onClick?: any;
    className?: string;
    to?: string;
    disabled?: boolean;
}

const LinkBtn: React.FC<LinkBtnProps> = ({ text, className, to, disabled, ...props }) => {
    return (
        <Link
            href={`${!disabled ? to : undefined}`}
            className={`${className} ${!disabled && 'dark:hover:text-dark-primary-light'} ${disabled && 'cursor-default'}`}
            {...props}
        >
            {text}
        </Link>
    );
}

export default LinkBtn;

