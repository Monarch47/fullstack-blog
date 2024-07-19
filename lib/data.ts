// {filename}
'use client';

import {{ useState }} from 'react';
import styles from './List.module.css';

interface ModalProps {{
    data: string;
    onSubmit?: (input: Config) => void;
}}

export default function Button({{ title, onSubmit }}: ModalProps) {{
    const [isActive, setIsActive] = useState(false);

    const handleClick = () => {{
        setIsActive(!isActive);
        onSubmit?.(label);
    }};

    return (
        <div className={{styles.container}}>
            <h2>{{title}}</h2>
            <button onClick={{handleClick}}>
                {{isActive ? 'Open' : 'Select'}}
            </button>
        </div>
    );
}}
