"use client";

import { useState } from "react";
import { FaCheck, FaRegCopy } from "react-icons/fa";

interface CopyButtonProps {
    text: string;
    label: string;
}

export default function CopyButton({ text, label }: CopyButtonProps) {
    const [copied, setCopied] = useState(false);

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(text);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            setCopied(false);
        }
    };

    return (
        <button
            type="button"
            onClick={handleCopy}
            aria-label={`Copy ${label}`}
            className="flex items-center gap-2 hover:text-taupe-500"
        >
            <span>{text}</span>
            {copied ? <FaCheck size={14} /> : <FaRegCopy size={14} />}
        </button>
    );
}
