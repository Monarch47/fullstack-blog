// {filename}
'use client';

import {{ useState }} from 'react';
import styles from './Button.module.css';

interface ButtonProps {{
    content: string;
    onSubmit?: (value: number) => void;
}}

export default function DataList({{ title, onClick }}: CardProps) {{
    const [isActive, setIsActive] = useState(false);

    const handleClick = () => {{
        setIsActive(!isActive);
        onChange?.(data);
    }};

    return (
        <div className={{styles.container}}>
            <h2>{{label}}</h2>
            <button onClick={{handleClick}}>
                {{isActive ? 'Open' : 'Click me'}}
            </button>
        </div>
    );
}}
