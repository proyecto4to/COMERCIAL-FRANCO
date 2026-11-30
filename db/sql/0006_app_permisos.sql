-- 0006 · Permisos finos del rol de aplicación.
-- Quitar un rol a un usuario es borrar un vínculo (no un documento): se permite solo en esa tabla y queda auditado por la API.
GRANT DELETE ON app.usuario_roles TO franco_app;
