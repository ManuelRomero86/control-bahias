# Finanzas Casa (app instalable con usuario)

App de finanzas del hogar: quincenas, tarjetas, vales, préstamos, contabilidad (estado de resultados, balance, libro diario) y descarga a Excel.
Se instala en el celular o la tablet como una app, tiene usuario y contraseña, y tus datos son los mismos en todos tus dispositivos.

Todo el código vive en esta carpeta. **No contiene datos personales:** tus movimientos se guardan en tu propia cuenta de Supabase.

## Puesta en marcha (una sola vez, ~15 minutos)

### 1. Crear tu base de datos en Supabase (gratis)
1. Entra a <https://supabase.com> y crea una cuenta. Crea un proyecto nuevo (elige la región más cercana y guarda la contraseña de la base).
2. Ve a **SQL Editor > New query**, pega todo el contenido de `supabase-schema.sql` y presiona **Run**. Esto crea la tabla y las reglas para que cada usuario solo vea sus propios datos.
3. Ve a **Project Settings > API** y copia:
   - **Project URL**
   - **anon public key** (la clave pública; **nunca** uses la `service_role`)
4. Abre `config.js` y pega esos dos datos entre las comillas. Guarda el archivo.

### 2. Publicar la app
En GitHub, entra a **Settings > Pages**, elige la rama donde esté esta carpeta (`main` y carpeta `/ (root)`) y guarda. La app quedará en:

`https://<tu-usuario>.github.io/control-bahias/finanzas/`

### 3. Crear tu usuario
1. Abre esa dirección y toca **Crear una cuenta**, con tu correo y una contraseña de al menos 8 caracteres.
2. Si Supabase te pide confirmar el correo, abre el enlace que te llega y vuelve a entrar.
3. **Recomendado, para que nadie más pueda crear cuentas:** en Supabase ve a **Authentication > Sign In / Providers** (o **Settings**) y desactiva **Allow new users to sign up**.

### 4. Traer tu información de la app actual
1. En la app de Claude (Finanzas Casa): **Ajustes > Respaldo > Exportar > Copiar**.
2. En la app nueva: **Ajustes > Respaldo > Importar**, pega el texto y toca **Reemplazar mis datos**.
3. Listo: se sube a tu cuenta y aparece igual en cualquier dispositivo donde entres con tu correo.

### 5. Instalarla
- **iPhone / iPad (Safari):** botón Compartir > **Agregar a pantalla de inicio**.
- **Android (Chrome):** menú ⋮ > **Instalar app** (o **Agregar a pantalla principal**).
- **Computadora (Chrome / Edge):** ícono de instalar en la barra de direcciones.

## Cómo funciona
- Los datos se guardan primero en el dispositivo y se sincronizan con tu cuenta cada vez que guardas, al abrir la app y cada 25 segundos.
- Sin internet puedes seguir capturando: los cambios se suben cuando regresa la conexión.
- Si usas la app en dos dispositivos a la vez, gana el último que guardó.
- **Cerrar sesión** borra los datos de ese dispositivo (siguen en tu cuenta).

## Diferencias con la versión dentro de Claude
- La IA usa la API de DeepSeek (se cobra por uso) a través de una función de Supabase.
- Sí incluye todo lo demás, incluida la descarga a Excel.

## Activar la IA (una sola vez)
1. En <https://platform.deepseek.com> crea una clave de API, y carga solo el saldo que estés dispuesto a gastar.
2. Supabase > **Edge Functions > Secrets**: agrega `DEEPSEEK_API_KEY` (tu clave) y `ALLOWED_EMAIL` (el correo con el que entras a la app).
3. Supabase > **Edge Functions > Deploy a new function > Via Editor**: nombre `ia`, pega `supabase/functions/ia/index.ts` y publica.
4. En los ajustes de la función, desactiva **Verify JWT with legacy secret** (la función valida tu sesión y tu correo por sí misma).

La clave de API **nunca** va en `config.js` ni en el repositorio.

## Seguridad
- La tabla tiene seguridad por fila: una cuenta no puede leer ni escribir datos de otra.
- La clave `anon` de `config.js` es pública por diseño. No pegues ahí ninguna otra clave.
- Usa una contraseña única y larga.
