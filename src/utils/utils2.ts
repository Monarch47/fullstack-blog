// {filename}
export async function handleSubmit(value: number): Promise<number> {{
    try {{
        const response = await fetch(`/api/data/${{config}}`);
        if (!response.ok) throw new Error('Failed to fetch');
        return await response.json();
    }} catch (error) {{
        console.error('processData error:', error);
        throw error;
    }}
}}
