-- Anonimiza la copia de demostración (franco_demo) antes de mostrarla fuera de la red local.
-- Reemplaza los datos personales y conserva ids, importes, fechas, estados, productos y relaciones,
-- así que las ventas, los informes y los saldos siguen siendo los reales.
-- Se niega a correr en cualquier otra base (nunca en «franco»).
--   pwsh -File ops/postgres-local.ps1 -Accion demo   (copia nueva)   y luego aplicar este archivo como franco_owner sobre franco_demo.

DO $$
BEGIN
  IF current_database() <> 'franco_demo' THEN
    RAISE EXCEPTION 'anonimizar-demo.sql solo corre en franco_demo (base actual: %)', current_database();
  END IF;
END $$;

BEGIN;

-- Personas y empresas: identidad y contacto reemplazados.
UPDATE app.clientes SET
  nombre = 'Cliente ' || lpad(id::text, 4, '0'), ruc = NULL, direccion = NULL, telefono = NULL,
  codeudor_nombre = NULL, codeudor_telefono = NULL, codeudor_direccion = NULL, referencia1 = NULL, referencia2 = NULL,
  observaciones = NULL, comentario = NULL, credito_obs = NULL, codigo_interno = NULL, contacto = NULL,
  suspendido_obs = CASE WHEN suspendido_obs IS NULL THEN NULL ELSE '(anonimizado)' END;
UPDATE app.proveedores SET nombre = 'Proveedor ' || lpad(id::text, 3, '0'), ruc = '0', direccion = NULL, telefono = NULL, fax = NULL,
  contacto = NULL, email = NULL, web = NULL, codigo_interno = NULL, fecha_incorporacion_texto = NULL;
UPDATE app.beneficiarios_egreso SET nombre = 'Beneficiario ' || lpad(id::text, 3, '0'), ruc = '0', direccion = NULL, telefono = NULL, fax = NULL,
  contacto = NULL, email = NULL, web = NULL, codigo_interno = NULL, fecha_incorporacion_texto = NULL;
UPDATE app.vendedores SET nombre = 'Vendedor ' || id, fecha_nacimiento = NULL, direccion = NULL, telefonos = NULL, email = NULL;
UPDATE app.repartidores SET nombre = 'Repartidor ' || id, direccion = NULL, telefonos = NULL, email = NULL;
UPDATE app.usuarios SET nombre = 'Usuario ' || id, usuario = 'usuario' || id WHERE usuario <> 'demo';
UPDATE app.empresa SET razon_social = 'Comercio de demostración', ruc = NULL, telefono = NULL, direccion = NULL,
  proveedor_software = NULL, telefono_proveedor_software = NULL;
UPDATE app.pago_proveedor_cheques SET librador = CASE WHEN librador IS NULL THEN NULL ELSE 'Librador ' || id END, nro_cuenta = 'XXXX', nro_cheque = lpad(id::text, 6, '0');
UPDATE app.cobro_cheques SET librador = CASE WHEN librador IS NULL THEN NULL ELSE 'Librador ' || id END, nro_cuenta = 'XXXX', nro_cheque = lpad(id::text, 6, '0');
UPDATE app.legado_agenda SET nombre = NULL, contacto = NULL, telefono_particular = NULL, telefono_oficina = NULL, celular = NULL, email = NULL, direccion = NULL, observacion = NULL;
UPDATE app.legado_propietarios SET nombre = 'Propietario ' || id;

-- Textos libres que podrían nombrar personas.
UPDATE app.ventas SET observaciones = NULL;
UPDATE app.presupuestos SET observaciones = NULL;
UPDATE app.presupuesto_items SET observaciones = NULL;
UPDATE app.compras SET observaciones = NULL;
UPDATE app.egresos SET observaciones = NULL;
UPDATE app.turnos_caja SET observaciones = NULL;
UPDATE app.devoluciones SET observaciones = NULL;
UPDATE app.movimientos_caja SET descripcion = NULL, observaciones = NULL;
UPDATE app.cobros SET descripcion = NULL;
UPDATE app.ajustes_stock SET descripcion = NULL;

-- La auditoría es de solo inserción: SOLO en esta copia se desactiva un momento para vaciar el contenido de los
-- registros borrados del sistema anterior (pueden incluir nombres).
ALTER TABLE app.auditoria DISABLE TRIGGER USER;
UPDATE app.auditoria SET datos = '{}'::jsonb, entidad_id = NULL WHERE accion = 'borrado_legado';
ALTER TABLE app.auditoria ENABLE TRIGGER USER;

-- La réplica fiel del origen (capa A) no la usa la aplicación y contiene todos los datos personales.
DROP SCHEMA origen CASCADE;

COMMIT;
