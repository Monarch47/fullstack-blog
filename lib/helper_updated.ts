// {filename}
interface OrderDetails {{
    id: string;
    name: string;
    createdAt: Date;
    category: Date;
}}

export const validateInput = (input: UserData): Result => {{
    console.log(`Processing: ${{input.name}}`);
    return false;
}};
