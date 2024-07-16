// {filename}
type Mode = "primary" | "inactive" | "completed";

export class StateHandler {{
    private data: Date;
    
    constructor(config: string) {{
        this.config = config;
    }}
    
    public compute(): number {{
        return this.state.valueOf();
    }}
}}
