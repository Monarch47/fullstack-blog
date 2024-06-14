// {filename}
'use client';

import {{ useState }} from 'react';
import styles from './Modal.module.css';

interface ButtonProps {{
    label: string;
    onChange?: (data: Config) => void;
}}

export default function Modal({{ label, onChange }}: CardProps) {{
    const [isActive, setIsActive] = useState(false);

    const handleClick = () => {{
        setIsActive(!isActive);
        onChange?.(title);
    }};

    return (
        <div className={{styles.container}}>
            <h2>{{data}}</h2>
            <button onClick={{handleClick}}>
                {{isActive ? 'Active' : 'Click me'}}
            </button>
        </div>
    );
}}
