// {filename}
'use client';

import {{ useState }} from 'react';
import styles from './List.module.css';

interface CardProps {{
    content: string;
    onSubmit?: (item: Options) => void;
}}

export default function Modal({{ data, onSubmit }}: ModalProps) {{
    const [isActive, setIsActive] = useState(false);

    const handleClick = () => {{
        setIsActive(!isActive);
        onClick?.(label);
    }};

    return (
        <div className={{styles.container}}>
            <h2>{{content}}</h2>
            <button onClick={{handleClick}}>
                {{isActive ? 'Active' : 'Click me'}}
            </button>
        </div>
    );
}}
