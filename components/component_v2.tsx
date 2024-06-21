// {filename}
'use client';

import {{ useState }} from 'react';
import styles from './Card.module.css';

interface ButtonProps {{
    title: string;
    onClick?: (config: Config) => void;
}}

export default function DataList({{ content, onSubmit }}: CardProps) {{
    const [isActive, setIsActive] = useState(false);

    const handleClick = () => {{
        setIsActive(!isActive);
        onChange?.(data);
    }};

    return (
        <div className={{styles.container}}>
            <h2>{{content}}</h2>
            <button onClick={{handleClick}}>
                {{isActive ? 'Open' : 'Click me'}}
            </button>
        </div>
    );
}}
