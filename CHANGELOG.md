# Cambios

Este archivo sigue el formato de [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/) y el versionado [SemVer](https://semver.org/lang/es/).

## [0.1.1] - 2026-10-29

### Seguridad
- La ventana de aprobación muestra `run_command` completo (antes se cortaba a 500 caracteres y lo que seguía se ejecutaba sin verse); por encima de 4000 caracteres avisa en vez de cortar en silencio.
- Secuencias ANSI, retornos de carro y caracteres bidi/de ancho cero en los argumentos se muestran marcados (`⟨U+001B⟩`) para que no puedan ocultar ni reordenar lo que se aprueba.
- Enter ya no aprueba una acción: hace falta `y`. `run_command` ya no ofrece "permitir siempre".
- La carpeta `~/.nebulacodex` se crea con permisos `0700`.

### Corregido
- Esc no cortaba la respuesta en curso: el aborto dejaba de reenviarse al recibir las cabeceras y el stream seguía hasta terminar.
- `search_text` y `find_files` eran síncronos y congelaban la interfaz; ahora son asíncronos y se pueden cancelar.
- `read_file` con `offset` ya no parte emojis ni otros caracteres fuera del BMP entre páginas.
- Los iniciadores usan `npm ci` cuando hay `package-lock.json`, en vez de `npm install`.

## [0.1.0] - 2026-10-22

Primera versión pública.

### Agregado
- Agente de código para la terminal con herramientas de archivos, búsqueda, comandos y `fetch_url`, con aprobación previa para todo lo que modifica algo.
- 27 proveedores de IA preconfigurados y soporte para cualquier endpoint compatible con OpenAI; configuración dentro de la app con `/providers`.
- Enrutamiento por tarea (`/route`), chats guardados, exportación a Markdown y `/undo`.
- `nebulacodex --version` y `--help`.
- Instaladores autónomos (con Node.js incluido) para Windows (`.exe` y `.zip` portátil), macOS (`.dmg`) y Linux (`.sh`, x64 y arm64), con acceso directo en el escritorio, menú y desinstalador.
- Integración continua en Windows, macOS y Linux, y publicación automática de Releases al subir un tag `vX.Y.Z`.
- Licencia MIT, documentación (README, auditoría, informe de pruebas, modelos y proveedores) y guías de contribución y seguridad.

[0.1.1]: https://github.com/Tpskevin13/NebulaCodex/releases/tag/v0.1.1
[0.1.0]: https://github.com/Tpskevin13/NebulaCodex/releases/tag/v0.1.0
