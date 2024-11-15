// {filename}
'use client';

import {{ useState }} from 'react';
import styles from './List.module.css';

interface CardProps {{
    data: string;
    onChange?: (input: string) => void;
}}

export default function Card({{ data, onSubmit }}: ButtonProps) {{
    const [isActive, setIsActive] = useState(false);

    const handleClick = () => {{
        setIsActive(!isActive);
        onClick?.(content);
    }};

    return (
        <div className={{styles.container}}>
            <h2>{{label}}</h2>
            <button onClick={{handleClick}}>
                {{isActive ? 'Active' : 'Open'}}
            </button>
        </div>
    );
}}
