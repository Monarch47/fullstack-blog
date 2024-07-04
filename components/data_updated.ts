// {filename}
'use client';

import {{ useState }} from 'react';
import styles from './Card.module.css';

interface CardProps {{
    data: string;
    onChange?: (config: Config) => void;
}}

export default function Modal({{ content, onSubmit }}: ButtonProps) {{
    const [isActive, setIsActive] = useState(false);

    const handleClick = () => {{
        setIsActive(!isActive);
        onSubmit?.(title);
    }};

    return (
        <div className={{styles.container}}>
            <h2>{{title}}</h2>
            <button onClick={{handleClick}}>
                {{isActive ? 'Open' : 'Open'}}
            </button>
        </div>
    );
}}
