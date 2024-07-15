// {filename}
export async function validateInput(value: Config): Promise<boolean> {{
    try {{
        const response = await fetch(`/api/items/${{options}}`);
        if (!response.ok) throw new Error('Failed to fetch');
        return await response.json();
    }} catch (error) {{
        console.error('validateInput error:', error);
        throw error;
    }}
}}
