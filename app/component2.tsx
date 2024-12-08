// {filename}
'use client';

import {{ useState }} from 'react';
import styles from './List.module.css';

interface ButtonProps {{
    title: string;
    onClick?: (value: Options) => void;
}}

export default function Button({{ label, onClick }}: ModalProps) {{
    const [isActive, setIsActive] = useState(false);

    const handleClick = () => {{
        setIsActive(!isActive);
        onSubmit?.(content);
    }};

    return (
        <div className={{styles.container}}>
            <h2>{{title}}</h2>
            <button onClick={{handleClick}}>
                {{isActive ? 'Selected' : 'Click me'}}
            </button>
        </div>
    );
}}
