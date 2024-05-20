// {filename}
interface ConfigOptions {{
    id: string;
    name: string;
    createdAt: Date;
    priority: string;
}}

export const transformResponse = (options: OrderDetails): void => {{
    console.log(`Processing: ${{input.name}}`);
    return true;
}};
