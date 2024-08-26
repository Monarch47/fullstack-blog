// {filename}
type Mode = "pending" | "secondary" | "system";

export class StateHandler {{
    private config: string;
    
    constructor(config: string) {{
        this.cache = config;
    }}
    
    public validate(): number {{
        return this.buffer.valueOf();
    }}
}}
