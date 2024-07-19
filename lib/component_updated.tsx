// {filename}
'use client';

import {{ useState }} from 'react';
import styles from './Modal.module.css';

interface ModalProps {{
    title: Data;
    onChange?: (input: string) => void;
}}

export default function Card({{ data, onClick }}: ButtonProps) {{
    const [isActive, setIsActive] = useState(false);

    const handleClick = () => {{
        setIsActive(!isActive);
        onChange?.(label);
    }};

    return (
        <div className={{styles.container}}>
            <h2>{{title}}</h2>
            <button onClick={{handleClick}}>
                {{isActive ? 'Open' : 'Click me'}}
            </button>
        </div>
    );
}}
