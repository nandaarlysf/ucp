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

-- 2. Memasukkan Minimal 50 Data Kompleks
INSERT INTO items_data (name, category, description, attributes, metrics) VALUES
-- Kategori: Weather (10 data)
('Global IoT Climate Node Alpha', 'Weather', 'Sensor lingkungan tingkat lanjut untuk pemantauan cuaca ekstrem di Jakarta.', '{"unit": "Metric", "location": "Jakarta", "precision": 0.01}', '{"temperature": 30.5, "humidity": 82, "pressure": 1012}'),
('Global IoT Climate Node Beta', 'Weather', 'Sensor lingkungan tingkat lanjut untuk pemantauan cuaca ekstrem di Bandung.', '{"unit": "Metric", "location": "Bandung", "precision": 0.01}', '{"temperature": 24.2, "humidity": 88, "pressure": 1010}'),
('Global IoT Climate Node Gamma', 'Weather', 'Sensor lingkungan tingkat lanjut untuk pemantauan cuaca ekstrem di Surabaya.', '{"unit": "Metric", "location": "Surabaya", "precision": 0.01}', '{"temperature": 33.1, "humidity": 75, "pressure": 1011}'),
('Global IoT Climate Node Delta', 'Weather', 'Sensor lingkungan tingkat lanjut untuk pemantauan cuaca ekstrem di Yogyakarta.', '{"unit": "Metric", "location": "Yogyakarta", "precision": 0.01}', '{"temperature": 28.7, "humidity": 80, "pressure": 1012}'),
('Global IoT Climate Node Epsilon', 'Weather', 'Sensor lingkungan tingkat lanjut untuk pemantauan cuaca ekstrem di Medan.', '{"unit": "Metric", "location": "Medan", "precision": 0.01}', '{"temperature": 29.4, "humidity": 85, "pressure": 1013}'),
('Global IoT Climate Node Zeta', 'Weather', 'Sensor lingkungan tingkat lanjut untuk pemantauan cuaca ekstrem di Makassar.', '{"unit": "Metric", "location": "Makassar", "precision": 0.01}', '{"temperature": 31.8, "humidity": 78, "pressure": 1011}'),
('Global IoT Climate Node Eta', 'Weather', 'Sensor lingkungan tingkat lanjut untuk pemantauan cuaca ekstrem di Denpasar.', '{"unit": "Metric", "location": "Denpasar", "precision": 0.01}', '{"temperature": 30.2, "humidity": 81, "pressure": 1012}'),
('Global IoT Climate Node Theta', 'Weather', 'Sensor lingkungan tingkat lanjut untuk pemantauan cuaca ekstrem di Semarang.', '{"unit": "Metric", "location": "Semarang", "precision": 0.01}', '{"temperature": 32.0, "humidity": 77, "pressure": 1012}'),
('Global IoT Climate Node Iota', 'Weather', 'Sensor lingkungan tingkat lanjut untuk pemantauan cuaca ekstrem di Palembang.', '{"unit": "Metric", "location": "Palembang", "precision": 0.01}', '{"temperature": 30.9, "humidity": 83, "pressure": 1013}'),
('Global IoT Climate Node Kappa', 'Weather', 'Sensor lingkungan tingkat lanjut untuk pemantauan cuaca ekstrem di Balikpapan.', '{"unit": "Metric", "location": "Balikpapan", "precision": 0.01}', '{"temperature": 29.8, "humidity": 84, "pressure": 1012}'),

-- Kategori: OpenRouter AI Models (11 data)
('AI LLM Router Model v1', 'OpenRouter', 'Gateway model bahasa besar untuk optimasi token inferensi (GPT-4o).', '{"provider": "OpenAI", "max_tokens": 128000, "supports_vision": true}', '{"latency_ms": 110, "cost_per_1k": 0.005, "uptime": 99.99}'),
('AI LLM Router Model v2', 'OpenRouter', 'Gateway model bahasa besar untuk optimasi token inferensi (Claude 3.5 Sonnet).', '{"provider": "Anthropic", "max_tokens": 200000, "supports_vision": true}', '{"latency_ms": 140, "cost_per_1k": 0.003, "uptime": 99.95}'),
('AI LLM Router Model v3', 'OpenRouter', 'Gateway model bahasa besar untuk optimasi token inferensi (Gemini 1.5 Pro).', '{"provider": "Google", "max_tokens": 2000000, "supports_vision": true}', '{"latency_ms": 180, "cost_per_1k": 0.007, "uptime": 99.92}'),
('AI LLM Router Model v4', 'OpenRouter', 'Gateway model bahasa besar untuk optimasi token inferensi (Llama 3 70B).', '{"provider": "Meta", "max_tokens": 8192, "supports_vision": false}', '{"latency_ms": 80, "cost_per_1k": 0.0007, "uptime": 99.98}'),
('AI LLM Router Model v5', 'OpenRouter', 'Gateway model bahasa besar untuk optimasi token inferensi (Mistral Large 2).', '{"provider": "Mistral", "max_tokens": 32768, "supports_vision": false}', '{"latency_ms": 120, "cost_per_1k": 0.004, "uptime": 99.90}'),
('AI LLM Router Model v6', 'OpenRouter', 'Gateway model bahasa besar untuk optimasi token inferensi (Command R+).', '{"provider": "Cohere", "max_tokens": 128000, "supports_vision": false}', '{"latency_ms": 95, "cost_per_1k": 0.0025, "uptime": 99.94}'),
('AI LLM Router Model v7', 'OpenRouter', 'Gateway model bahasa besar untuk optimasi token inferensi (Qwen 2.5 72B).', '{"provider": "Alibaba", "max_tokens": 32768, "supports_vision": false}', '{"latency_ms": 70, "cost_per_1k": 0.0004, "uptime": 99.97}'),
('AI LLM Router Model v8', 'OpenRouter', 'Gateway model bahasa besar untuk optimasi token inferensi (DeepSeek Coder).', '{"provider": "DeepSeek", "max_tokens": 128000, "supports_vision": false}', '{"latency_ms": 130, "cost_per_1k": 0.0002, "uptime": 99.91}'),
('AI LLM Router Model v9', 'OpenRouter', 'Gateway model bahasa besar untuk optimasi token inferensi (GPT-3.5 Turbo).', '{"provider": "OpenAI", "max_tokens": 16385, "supports_vision": false}', '{"latency_ms": 60, "cost_per_1k": 0.001, "uptime": 99.99}'),
('AI LLM Router Model v10', 'OpenRouter', 'Gateway model bahasa besar untuk optimasi token inferensi (Claude 3 Haiku).', '{"provider": "Anthropic", "max_tokens": 200000, "supports_vision": false}', '{"latency_ms": 75, "cost_per_1k": 0.00025, "uptime": 99.96}'),
('AI LLM Router Model v11', 'OpenRouter', 'Gateway model bahasa besar untuk optimasi token inferensi (Llama 3 8B).', '{"provider": "Meta", "max_tokens": 8192, "supports_vision": false}', '{"latency_ms": 45, "cost_per_1k": 0.0001, "uptime": 99.99}'),

-- Kategori: Finance Stock Feeds (10 data)
('Apple Stock Feed', 'Finance', 'Data pasar saham real-time untuk Apple Inc.', '{"symbol": "AAPL", "exchange": "NASDAQ", "currency": "USD", "sector": "Technology"}', '{"price": 192.50, "change_percent": 1.25, "volume": 52000000}'),
('Microsoft Stock Feed', 'Finance', 'Data pasar saham real-time untuk Microsoft Corp.', '{"symbol": "MSFT", "exchange": "NASDAQ", "currency": "USD", "sector": "Technology"}', '{"price": 420.10, "change_percent": -0.45, "volume": 23000000}'),
('Nvidia Stock Feed', 'Finance', 'Data pasar saham real-time untuk Nvidia Corp.', '{"symbol": "NVDA", "exchange": "NASDAQ", "currency": "USD", "sector": "Technology"}', '{"price": 875.12, "change_percent": 4.82, "volume": 89000000}'),
('Tesla Stock Feed', 'Finance', 'Data pasar saham real-time untuk Tesla Inc.', '{"symbol": "TSLA", "exchange": "NASDAQ", "currency": "USD", "sector": "Automotive"}', '{"price": 175.40, "change_percent": -2.15, "volume": 94000000}'),
('Amazon Stock Feed', 'Finance', 'Data pasar saham real-time untuk Amazon.com Inc.', '{"symbol": "AMZN", "exchange": "NASDAQ", "currency": "USD", "sector": "Consumer Cyclical"}', '{"price": 180.20, "change_percent": 0.85, "volume": 31000000}'),
('Alphabet Stock Feed', 'Finance', 'Data pasar saham real-time untuk Alphabet Inc.', '{"symbol": "GOOGL", "exchange": "NASDAQ", "currency": "USD", "sector": "Communication Services"}', '{"price": 152.30, "change_percent": 1.10, "volume": 25000000}'),
('Meta Stock Feed', 'Finance', 'Data pasar saham real-time untuk Meta Platforms Inc.', '{"symbol": "META", "exchange": "NASDAQ", "currency": "USD", "sector": "Communication Services"}', '{"price": 485.60, "change_percent": 2.30, "volume": 18000000}'),
('Netflix Stock Feed', 'Finance', 'Data pasar saham real-time untuk Netflix Inc.', '{"symbol": "NFLX", "exchange": "NASDAQ", "currency": "USD", "sector": "Communication Services"}', '{"price": 610.20, "change_percent": -0.90, "volume": 4500000}'),
('AMD Stock Feed', 'Finance', 'Data pasar saham real-time untuk Advanced Micro Devices Inc.', '{"symbol": "AMD", "exchange": "NASDAQ", "currency": "USD", "sector": "Technology"}', '{"price": 160.45, "change_percent": 3.15, "volume": 47000000}'),
('Intel Stock Feed', 'Finance', 'Data pasar saham real-time untuk Intel Corp.', '{"symbol": "INTC", "exchange": "NASDAQ", "currency": "USD", "sector": "Technology"}', '{"price": 35.20, "change_percent": -1.80, "volume": 38000000}'),

-- Kategori: E-commerce Product Listings (13 data)
('Razer DeathAdder v3 Pro', 'E-commerce', 'Mouse gaming ergonomis nirkabel premium.', '{"brand": "Razer", "model": "DeathAdder V3 Pro", "color": "Black", "weight": "63g"}', '{"rating": 4.8, "stock_count": 120, "return_rate": 1.2}'),
('Logitech G Pro X Superlight', 'E-commerce', 'Mouse gaming ultra-ringan profesional.', '{"brand": "Logitech", "model": "G Pro X Superlight", "color": "White", "weight": "60g"}', '{"rating": 4.9, "stock_count": 85, "return_rate": 0.8}'),
('Keychron K2 Mechanical Keyboard', 'E-commerce', 'Keyboard mekanik nirkabel 75% layout.', '{"brand": "Keychron", "model": "K2 V2", "switches": "Gateron Brown", "backlight": "RGB"}', '{"rating": 4.7, "stock_count": 150, "return_rate": 1.5}'),
('SteelSeries Arctis 7+ Wireless', 'E-commerce', 'Headset gaming nirkabel dengan audio spasial.', '{"brand": "SteelSeries", "model": "Arctis 7+", "connectivity": "2.4GHz Wireless", "battery": "30h"}', '{"rating": 4.6, "stock_count": 90, "return_rate": 2.1}'),
('ASUS ROG Swift OLED PG27AQDM', 'E-commerce', 'Monitor gaming OLED 27 inci 240Hz.', '{"brand": "ASUS", "model": "PG27AQDM", "panel": "OLED", "resolution": "1440p"}', '{"rating": 4.8, "stock_count": 40, "return_rate": 1.0}'),
('Sony WH-1000XM5 Headphones', 'E-commerce', 'Headphone nirkabel dengan noise-canceling kelas dunia.', '{"brand": "Sony", "model": "WH-1000XM5", "color": "Silver", "anc_level": "Premium"}', '{"rating": 4.8, "stock_count": 200, "return_rate": 1.1}'),
('Apple iPad Pro 11 M2', 'E-commerce', 'Tablet premium dengan layar Liquid Retina dan chip M2.', '{"brand": "Apple", "model": "iPad Pro 11", "chip": "M2", "storage": "256GB"}', '{"rating": 4.9, "stock_count": 70, "return_rate": 0.5}'),
('Samsung Galaxy S24 Ultra', 'E-commerce', 'Smartphone flagship dengan kamera 200MP dan S Pen.', '{"brand": "Samsung", "model": "Galaxy S24 Ultra", "color": "Titanium Gray", "storage": "512GB"}', '{"rating": 4.7, "stock_count": 110, "return_rate": 1.4}'),
('Dell XPS 13 9340 Laptop', 'E-commerce', 'Ultrabook tipis dan ringan dengan layar InfinityEdge.', '{"brand": "Dell", "model": "XPS 13 9340", "cpu": "Intel Core Ultra 7", "ram": "16GB"}', '{"rating": 4.6, "stock_count": 55, "return_rate": 1.8}'),
('Bose QuietComfort Ultra', 'E-commerce', 'Headphone ANC over-ear premium dengan audio spasial.', '{"brand": "Bose", "model": "QuietComfort Ultra", "color": "Black", "anc_level": "Premium"}', '{"rating": 4.7, "stock_count": 130, "return_rate": 1.3}'),
('Nintendo Switch OLED', 'E-commerce', 'Konsol game portabel dengan layar OLED 7 inci.', '{"brand": "Nintendo", "model": "Switch OLED", "color": "Neon Blue/Red", "screen": "OLED"}', '{"rating": 4.8, "stock_count": 300, "return_rate": 0.9}'),
('Sony PlayStation 5', 'E-commerce', 'Konsol game generasi terbaru dengan SSD ultra-cepat.', '{"brand": "Sony", "model": "PlayStation 5", "edition": "Disc Edition", "storage": "825GB SSD"}', '{"rating": 4.9, "stock_count": 150, "return_rate": 0.4}'),
('Xbox Series X', 'E-commerce', 'Konsol Xbox tercepat dan paling bertenaga yang pernah ada.', '{"brand": "Microsoft", "model": "Xbox Series X", "color": "Black", "storage": "1TB SSD"}', '{"rating": 4.7, "stock_count": 95, "return_rate": 1.0}'),

-- Kategori: SmartHome IoT Devices (11 data)
('Smart Bulb Living Room', 'SmartHome', 'Lampu bohlam pintar dengan warna RGB.', '{"brand": "Philips Hue", "model": "White & Color", "room": "Living Room", "protocol": "Zigbee"}', '{"power_watts": 9, "brightness": 800, "signal_dbm": -45}'),
('Smart Plug Kitchen', 'SmartHome', 'Steker pintar untuk memantau konsumsi daya.', '{"brand": "TP-Link", "model": "Kasa Smart", "room": "Kitchen", "protocol": "Wi-Fi"}', '{"power_watts": 1200, "active_hours": 12, "signal_dbm": -55}'),
('Smart Thermostat Hallway', 'SmartHome', 'Pengatur suhu pintar hemat energi.', '{"brand": "Nest", "model": "Learning Thermostat", "room": "Hallway", "protocol": "Wi-Fi"}', '{"power_watts": 2, "temperature": 22.5, "signal_dbm": -50}'),
('Smart Camera Porch', 'SmartHome', 'Kamera keamanan luar ruangan.', '{"brand": "Ring", "model": "Spotlight Cam", "room": "Porch", "protocol": "Wi-Fi"}', '{"power_watts": 5, "resolution_1080p": true, "signal_dbm": -60}'),
('Smart Lock Front Door', 'SmartHome', 'Kunci pintu pintar dengan akses kode PIN.', '{"brand": "Yale", "model": "Assure Lock 2", "room": "Front Door", "protocol": "Z-Wave"}', '{"battery_percent": 88, "locked": true, "signal_dbm": -48}'),
('Smart Speaker Bed', 'SmartHome', 'Speaker pintar dengan asisten suara terintegrasi.', '{"brand": "Amazon", "model": "Echo Dot 5", "room": "Bedroom", "protocol": "Wi-Fi"}', '{"volume": 40, "mic_active": true, "signal_dbm": -42}'),
('Smart Vacuum Ground', 'SmartHome', 'Robot penyedot debu dengan pemetaan LiDAR.', '{"brand": "Roborock", "model": "S8 Pro", "room": "Living Room", "protocol": "Wi-Fi"}', '{"battery_percent": 95, "status": "Charging", "signal_dbm": -52}'),
('Smart Air Purifier Study', 'SmartHome', 'Pembersih udara pintar dengan sensor PM2.5.', '{"brand": "Xiaomi", "model": "Smart Air Purifier 4", "room": "Study Room", "protocol": "Wi-Fi"}', '{"pm25_level": 12, "fan_speed": 2, "signal_dbm": -49}'),
('Smart Hub Closet', 'SmartHome', 'Hub kontrol terpusat untuk berbagai protokol IoT.', '{"brand": "Homey", "model": "Pro", "room": "Closet", "protocol": "Multi-protocol"}', '{"active_devices": 24, "cpu_load_pct": 15, "signal_dbm": -30}'),
('Smart Sensor Bath', 'SmartHome', 'Sensor kelembaban dan suhu ruangan.', '{"brand": "Aqara", "model": "Temp & Humidity", "room": "Bathroom", "protocol": "Zigbee"}', '{"battery_percent": 92, "humidity_pct": 65, "signal_dbm": -58}'),
('Smart Bulb Bedroom', 'SmartHome', 'Lampu pintar untuk kamar tidur dengan mode malam.', '{"brand": "Philips Hue", "model": "White & Color", "room": "Bedroom", "protocol": "Zigbee"}', '{"power_watts": 8, "brightness": 600, "signal_dbm": -48}');
