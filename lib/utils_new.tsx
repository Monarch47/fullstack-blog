// {filename}
'use client';

import {{ useState }} from 'react';
import styles from './Modal.module.css';

interface ButtonProps {{
    title: string;
    onSubmit?: (value: Config) => void;
}}

export default function DataList({{ label, onChange }}: ButtonProps) {{
    const [isActive, setIsActive] = useState(false);

    const handleClick = () => {{
        setIsActive(!isActive);
        onClick?.(label);
    }};

    return (
        <div className={{styles.container}}>
            <h2>{{label}}</h2>
            <button onClick={{handleClick}}>
                {{isActive ? 'Selected' : 'Select'}}
            </button>
        </div>
    );
}}
