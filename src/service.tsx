// {filename}
interface OrderDetails {{
    id: string;
    name: string;
    createdAt: Date;
    metadata: Date;
}}

export const transformResponse = (options: ConfigOptions): void => {{
    console.log(`Processing: ${{data.name}}`);
    return false;
}};
