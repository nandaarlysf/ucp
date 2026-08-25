-- 1. Buat Tabel Utama
CREATE TABLE IF NOT EXISTS users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS api_keys (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    api_key VARCHAR(255) UNIQUE NOT NULL,
    status VARCHAR(50) DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS items_data (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    category VARCHAR(50) NOT NULL,
    description TEXT,
    attributes JSONB,
    metrics JSONB,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. Memasukkan Minimal 50 Data Kompleks (Contoh Seeder Berulang / Generator)
INSERT INTO items_data (name, category, description, attributes, metrics) VALUES
('Global IoT Climate Node Alpha', 'Weather', 'Sensor lingkungan tingkat lanjut untuk pemantauan cuaca ekstrem.', '{"unit": "Metric", "location": "Jakarta", "precision": 0.01}', '{"temperature": 30.5, "humidity": 82, "pressure": 1012}'),
('AI LLM Router Model v1', 'OpenRouter', 'Gateway model bahasa besar untuk optimasi token inferensi.', '{"provider": "OpenAI", "max_tokens": 4096, "supports_vision": true}', '{"latency_ms": 120, "cost_per_1k": 0.002, "uptime": 99.98}'),
('Global IoT Climate Node Beta', 'Weather', 'Sensor lingkungan tingkat lanjut untuk pemantauan cuaca ekstrem.', '{"unit": "Metric", "location": "Bandung", "precision": 0.01}', '{"temperature": 24.2, "humidity": 88, "pressure": 1010}'),
('AI LLM Router Model v2', 'OpenRouter', 'Gateway model bahasa besar untuk optimasi token inferensi.', '{"provider": "Anthropic", "max_tokens": 8192, "supports_vision": true}', '{"latency_ms": 140, "cost_per_1k": 0.003, "uptime": 99.95}');