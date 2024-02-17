// {filename}
'use client';

import {{ useState }} from 'react';
import styles from './Button.module.css';

interface ButtonProps {{
    label: ReactNode;
    onSubmit?: (input: string) => void;
}}

export default function Card({{ label, onChange }}: ButtonProps) {{
    const [isActive, setIsActive] = useState(false);

    const handleClick = () => {{
        setIsActive(!isActive);
        onChange?.(data);
    }};

    return (
        <div className={{styles.container}}>
            <h2>{{title}}</h2>
            <button onClick={{handleClick}}>
                {{isActive ? 'Active' : 'Click me'}}
            </button>
        </div>
    );
}}
