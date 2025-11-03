CREATE TABLE tickets (
  id SERIAL PRIMARY KEY,
  titulo VARCHAR(255) NOT NULL,
  descricao TEXT,
  tipo_cliente VARCHAR(20) NOT NULL CHECK (tipo_cliente IN ('GRATUITO', 'BASICO', 'PREMIUM')),
  status VARCHAR(20) NOT NULL DEFAULT 'PENDENTE',
  urgencia_calculada VARCHAR(20),
  criado_em TIMESTAMP WITH TIME ZONE DEFAULT now(),
  atualizado_em TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Trigger para atualizar atualizado_em:
CREATE OR REPLACE FUNCTION trigger_set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.atualizado_em = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_update_updated_at
BEFORE UPDATE ON tickets
FOR EACH ROW
EXECUTE PROCEDURE trigger_set_updated_at();
