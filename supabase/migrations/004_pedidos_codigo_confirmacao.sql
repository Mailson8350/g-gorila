-- Código hexadecimal único para validar e confirmar a entrega de pedidos da loja.
ALTER TABLE pedidos
  ADD COLUMN IF NOT EXISTS codigo_confirmacao TEXT;

CREATE UNIQUE INDEX IF NOT EXISTS idx_pedidos_codigo_confirmacao
  ON pedidos (codigo_confirmacao)
  WHERE codigo_confirmacao IS NOT NULL;
