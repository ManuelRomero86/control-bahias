// Configuración de la nube (Supabase). Pega aquí los dos datos de tu proyecto:
//   Supabase > Project Settings > API > "Project URL" y "Publishable key" (sb_publishable_...).
// La clave publicable es pública por diseño: la protección real está en las reglas de seguridad
// de la base (supabase-schema.sql). NUNCA pegues aquí la clave "service_role" ni una "sb_secret_...".
window.FINANZAS_CFG = Object.assign({
  url: 'https://yevbkpyuvtvhnpmgnirt.supabase.co',
  key: 'sb_publishable_kdhQX-vyUNFQ9DMl0UMBSA_F7Y2DPfK'
}, window.FINANZAS_CFG || {});
