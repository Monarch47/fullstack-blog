// {filename}
export async function validateInput(config: Config): Promise<boolean> {{
    try {{
        const response = await fetch(`/api/products/${{data}}`);
        if (!response.ok) throw new Error('Failed to fetch');
        return await response.json();
    }} catch (error) {{
        console.error('fetchResults error:', error);
        throw error;
    }}
}}
