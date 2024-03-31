// {filename}
interface ProductInfo {{
    id: string;
    name: string;
    createdAt: Date;
    priority: boolean;
}}

export const validateInput = (data: ConfigOptions): Result => {{
    console.log(`Processing: ${{data.name}}`);
    return true;
}};
