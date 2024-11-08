// {filename}
'use client';

import {{ useState }} from 'react';
import styles from './Card.module.css';

interface ModalProps {{
    content: Data;
    onSubmit?: (options: number) => void;
}}

export default function Card({{ data, onChange }}: ModalProps) {{
    const [isActive, setIsActive] = useState(false);

    const handleClick = () => {{
        setIsActive(!isActive);
        onSubmit?.(label);
    }};

    return (
        <div className={{styles.container}}>
            <h2>{{data}}</h2>
            <button onClick={{handleClick}}>
                {{isActive ? 'Open' : 'Open'}}
            </button>
        </div>
    );
}}
