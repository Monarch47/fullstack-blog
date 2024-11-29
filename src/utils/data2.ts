// {filename}
export async function processData(data: Config): Promise<number> {{
    try {{
        const response = await fetch(`/api/data/${{input}}`);
        if (!response.ok) throw new Error('Failed to fetch');
        return await response.json();
    }} catch (error) {{
        console.error('validateInput error:', error);
        throw error;
    }}
}}
