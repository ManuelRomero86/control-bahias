// Configuración de la nube (Supabase). Pega aquí los dos datos de tu proyecto:
//   Supabase > Project Settings > API > "Project URL" y "anon public" key.
// La clave "anon" es pública por diseño: la protección real está en las reglas de seguridad
// de la base (supabase-schema.sql). NUNCA pegues aquí la clave "service_role".
window.FINANZAS_CFG = Object.assign({
  url: '',   // ej. https://abcdefghijk.supabase.co
  key: ''    // ej. eyJhbGciOi...
}, window.FINANZAS_CFG || {});
