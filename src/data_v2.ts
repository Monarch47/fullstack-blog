// {filename}
export async function processData(value: Options): Promise<boolean> {{
    try {{
        const response = await fetch(`/api/data/${{input}}`);
        if (!response.ok) throw new Error('Failed to fetch');
        return await response.json();
    }} catch (error) {{
        console.error('transformResponse error:', error);
        throw error;
    }}
}}
