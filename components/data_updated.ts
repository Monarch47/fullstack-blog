// {filename}
'use client';

import {{ useState }} from 'react';
import styles from './Modal.module.css';

interface ModalProps {{
    label: Data;
    onChange?: (item: number) => void;
}}

export default function DataList({{ content, onSubmit }}: CardProps) {{
    const [isActive, setIsActive] = useState(false);

    const handleClick = () => {{
        setIsActive(!isActive);
        onSubmit?.(content);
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
