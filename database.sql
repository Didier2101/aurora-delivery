-- WARNING: This schema is for context only and is not meant to be run.
-- Table order and constraints may not be valid for execution.

CREATE TABLE public.categorias (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  restaurante_id uuid,
  nombre text NOT NULL,
  descripcion text,
  activa boolean DEFAULT true,
  creada_en timestamp with time zone DEFAULT now(),
  CONSTRAINT categorias_pkey PRIMARY KEY (id),
  CONSTRAINT categorias_restaurante_id_fkey FOREIGN KEY (restaurante_id) REFERENCES public.restaurantes(id)
);
CREATE TABLE public.clientes (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  usuario_auth_id uuid,
  nombre text NOT NULL,
  telefono text NOT NULL,
  direccion text NOT NULL,
  referencia text,
  lat double precision,
  lng double precision,
  creado_en timestamp with time zone DEFAULT now(),
  actualizado_en timestamp with time zone DEFAULT now(),
  CONSTRAINT clientes_pkey PRIMARY KEY (id),
  CONSTRAINT clientes_usuario_auth_id_fkey FOREIGN KEY (usuario_auth_id) REFERENCES auth.users(id)
);
CREATE TABLE public.configuraciones_restaurante (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  restaurante_id uuid,
  clave text NOT NULL,
  valor jsonb,
  CONSTRAINT configuraciones_restaurante_pkey PRIMARY KEY (id),
  CONSTRAINT configuraciones_restaurante_restaurante_id_fkey FOREIGN KEY (restaurante_id) REFERENCES public.restaurantes(id)
);
CREATE TABLE public.entregas (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  orden_id uuid,
  repartidor_id uuid,
  asignada_en timestamp with time zone DEFAULT now(),
  recogida_en timestamp with time zone,
  entregada_en timestamp with time zone,
  estado USER-DEFINED,
  notas text,
  CONSTRAINT entregas_pkey PRIMARY KEY (id),
  CONSTRAINT entregas_orden_id_fkey FOREIGN KEY (orden_id) REFERENCES public.ordenes(id),
  CONSTRAINT entregas_repartidor_id_fkey FOREIGN KEY (repartidor_id) REFERENCES public.personal(id)
);
CREATE TABLE public.horarios_restaurante (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  restaurante_id uuid,
  dia USER-DEFINED NOT NULL,
  hora_apertura time without time zone NOT NULL,
  hora_cierre time without time zone NOT NULL,
  activo boolean DEFAULT true,
  creado_en timestamp with time zone DEFAULT now(),
  CONSTRAINT horarios_restaurante_pkey PRIMARY KEY (id),
  CONSTRAINT horarios_restaurante_restaurante_id_fkey FOREIGN KEY (restaurante_id) REFERENCES public.restaurantes(id)
);
CREATE TABLE public.ingredientes (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  nombre text NOT NULL UNIQUE,
  es_alergeno boolean DEFAULT false,
  creado_en timestamp with time zone DEFAULT now(),
  CONSTRAINT ingredientes_pkey PRIMARY KEY (id)
);
CREATE TABLE public.opciones_grupo (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  restaurante_id uuid,
  nombre text NOT NULL,
  obligatorio boolean DEFAULT true,
  multiple boolean DEFAULT false,
  creado_en timestamp with time zone DEFAULT now(),
  CONSTRAINT opciones_grupo_pkey PRIMARY KEY (id),
  CONSTRAINT opciones_grupo_restaurante_id_fkey FOREIGN KEY (restaurante_id) REFERENCES public.restaurantes(id)
);
CREATE TABLE public.opciones_item (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  grupo_id uuid,
  nombre text NOT NULL,
  precio_adicional numeric DEFAULT 0,
  activo boolean DEFAULT true,
  creado_en timestamp with time zone DEFAULT now(),
  CONSTRAINT opciones_item_pkey PRIMARY KEY (id),
  CONSTRAINT opciones_item_grupo_id_fkey FOREIGN KEY (grupo_id) REFERENCES public.opciones_grupo(id)
);
CREATE TABLE public.orden_detalles (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  orden_id uuid,
  producto_id uuid,
  nombre_producto text NOT NULL,
  cantidad integer NOT NULL DEFAULT 1,
  precio_unitario numeric NOT NULL,
  total_producto numeric NOT NULL,
  ingredientes_excluidos ARRAY,
  opciones_seleccionadas jsonb,
  extras jsonb,
  creado_en timestamp with time zone DEFAULT now(),
  CONSTRAINT orden_detalles_pkey PRIMARY KEY (id),
  CONSTRAINT orden_detalles_orden_id_fkey FOREIGN KEY (orden_id) REFERENCES public.ordenes(id),
  CONSTRAINT orden_detalles_producto_id_fkey FOREIGN KEY (producto_id) REFERENCES public.productos(id)
);
CREATE TABLE public.ordenes (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  restaurante_id uuid,
  cliente_id uuid,
  tipo USER-DEFINED NOT NULL DEFAULT 'domicilio'::tipo_orden,
  nombre_cliente text NOT NULL,
  telefono_cliente text NOT NULL,
  direccion_entrega text,
  referencia_entrega text,
  lat double precision,
  lng double precision,
  estado USER-DEFINED NOT NULL DEFAULT 'aceptada'::estado_orden,
  subtotal numeric NOT NULL,
  costo_envio numeric DEFAULT 0,
  descuento numeric DEFAULT 0,
  total numeric NOT NULL,
  nota text,
  cancelada_por text,
  motivo_cancelacion text,
  aceptada_por uuid,
  creada_en timestamp with time zone DEFAULT now(),
  actualizada_en timestamp with time zone DEFAULT now(),
  CONSTRAINT ordenes_pkey PRIMARY KEY (id),
  CONSTRAINT ordenes_restaurante_id_fkey FOREIGN KEY (restaurante_id) REFERENCES public.restaurantes(id),
  CONSTRAINT ordenes_cliente_id_fkey FOREIGN KEY (cliente_id) REFERENCES public.clientes(id),
  CONSTRAINT ordenes_aceptada_por_fkey FOREIGN KEY (aceptada_por) REFERENCES public.personal(id)
);
CREATE TABLE public.pagos (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  orden_id uuid,
  metodo USER-DEFINED NOT NULL,
  estado USER-DEFINED DEFAULT 'pendiente'::estado_pago,
  monto numeric NOT NULL,
  referencia_transaccion text,
  creado_en timestamp with time zone DEFAULT now(),
  CONSTRAINT pagos_pkey PRIMARY KEY (id),
  CONSTRAINT pagos_orden_id_fkey FOREIGN KEY (orden_id) REFERENCES public.ordenes(id)
);
CREATE TABLE public.personal (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  usuario_id uuid,
  restaurante_id uuid,
  rol USER-DEFINED NOT NULL,
  nombre text NOT NULL,
  telefono text,
  activo boolean DEFAULT true,
  esta_en_reparto boolean DEFAULT false,
  creado_en timestamp with time zone DEFAULT now(),
  CONSTRAINT personal_pkey PRIMARY KEY (id),
  CONSTRAINT personal_usuario_id_fkey FOREIGN KEY (usuario_id) REFERENCES auth.users(id),
  CONSTRAINT personal_restaurante_id_fkey FOREIGN KEY (restaurante_id) REFERENCES public.restaurantes(id)
);
CREATE TABLE public.producto_ingredientes (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  producto_id uuid,
  ingrediente_id uuid,
  requerido boolean DEFAULT true,
  CONSTRAINT producto_ingredientes_pkey PRIMARY KEY (id),
  CONSTRAINT producto_ingredientes_producto_id_fkey FOREIGN KEY (producto_id) REFERENCES public.productos(id),
  CONSTRAINT producto_ingredientes_ingrediente_id_fkey FOREIGN KEY (ingrediente_id) REFERENCES public.ingredientes(id)
);
CREATE TABLE public.producto_opciones (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  producto_id uuid,
  grupo_id uuid,
  CONSTRAINT producto_opciones_pkey PRIMARY KEY (id),
  CONSTRAINT producto_opciones_producto_id_fkey FOREIGN KEY (producto_id) REFERENCES public.productos(id),
  CONSTRAINT producto_opciones_grupo_id_fkey FOREIGN KEY (grupo_id) REFERENCES public.opciones_grupo(id)
);
CREATE TABLE public.productos (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  restaurante_id uuid,
  categoria_id uuid,
  nombre text NOT NULL,
  descripcion text,
  precio numeric NOT NULL,
  imagen_url text,
  activo boolean DEFAULT true,
  agotado boolean DEFAULT false,
  creado_en timestamp with time zone DEFAULT now(),
  actualizado_en timestamp with time zone DEFAULT now(),
  CONSTRAINT productos_pkey PRIMARY KEY (id),
  CONSTRAINT productos_restaurante_id_fkey FOREIGN KEY (restaurante_id) REFERENCES public.restaurantes(id),
  CONSTRAINT productos_categoria_id_fkey FOREIGN KEY (categoria_id) REFERENCES public.categorias(id)
);
CREATE TABLE public.promociones (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  restaurante_id uuid,
  nombre text NOT NULL,
  descripcion text,
  descuento_porcentaje integer NOT NULL,
  aplica_a USER-DEFINED DEFAULT 'todo'::alcance_promocion,
  objetivo_id uuid,
  activa boolean DEFAULT true,
  fecha_inicio timestamp with time zone,
  fecha_fin timestamp with time zone,
  solo_nuevos_clientes boolean DEFAULT false,
  creada_en timestamp with time zone DEFAULT now(),
  CONSTRAINT promociones_pkey PRIMARY KEY (id),
  CONSTRAINT promociones_restaurante_id_fkey FOREIGN KEY (restaurante_id) REFERENCES public.restaurantes(id)
);
CREATE TABLE public.propinas (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  orden_id uuid,
  monto numeric NOT NULL,
  metodo USER-DEFINED DEFAULT 'efectivo'::metodo_pago,
  otorgada_a uuid,
  tipo text CHECK (tipo = ANY (ARRAY['mesero'::text, 'repartidor'::text])),
  creada_en timestamp with time zone DEFAULT now(),
  CONSTRAINT propinas_pkey PRIMARY KEY (id),
  CONSTRAINT propinas_orden_id_fkey FOREIGN KEY (orden_id) REFERENCES public.ordenes(id),
  CONSTRAINT propinas_otorgada_a_fkey FOREIGN KEY (otorgada_a) REFERENCES public.personal(id)
);
CREATE TABLE public.restaurantes (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  dueno_id uuid,
  nombre text NOT NULL,
  slug text UNIQUE,
  logo_url text,
  direccion text NOT NULL,
  telefono text,
  lat double precision,
  lng double precision,
  esta_abierto boolean DEFAULT true,
  valor_envio_base numeric DEFAULT 2000,
  distancia_base_km numeric DEFAULT 1,
  valor_km_adicional numeric DEFAULT 2000,
  radio_entrega_metros integer DEFAULT 5000,
  creado_en timestamp with time zone DEFAULT now(),
  actualizado_en timestamp with time zone DEFAULT now(),
  CONSTRAINT restaurantes_pkey PRIMARY KEY (id),
  CONSTRAINT restaurantes_dueno_id_fkey FOREIGN KEY (dueno_id) REFERENCES auth.users(id)
);
CREATE TABLE public.tiempos_orden (
  orden_id uuid NOT NULL,
  creada_en timestamp with time zone DEFAULT now(),
  preparando_en timestamp with time zone,
  lista_en timestamp with time zone,
  en_camino_en timestamp with time zone,
  entregada_en timestamp with time zone,
  cancelada_en timestamp with time zone,
  CONSTRAINT tiempos_orden_pkey PRIMARY KEY (orden_id),
  CONSTRAINT tiempos_orden_orden_id_fkey FOREIGN KEY (orden_id) REFERENCES public.ordenes(id)
);