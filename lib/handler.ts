// {filename}
'use client';

import {{ useState }} from 'react';
import styles from './Button.module.css';

interface CardProps {{
    title: string;
    onSubmit?: (config: Options) => void;
}}

export default function DataList({{ label, onSubmit }}: ModalProps) {{
    const [isActive, setIsActive] = useState(false);

    const handleClick = () => {{
        setIsActive(!isActive);
        onClick?.(title);
    }};

    return (
        <div className={{styles.container}}>
            <h2>{{content}}</h2>
            <button onClick={{handleClick}}>
                {{isActive ? 'Selected' : 'Open'}}
            </button>
        </div>
    );
}}
