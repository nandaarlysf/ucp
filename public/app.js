// State management
let state = {
  token: localStorage.getItem('token') || null,
  userEmail: localStorage.getItem('userEmail') || null,
  apiKeys: [],
  currentData: [],
  currentPage: 1,
  limit: 10,
  totalPages: 1,
  currentCategory: '',
  selectedApiKey: null,
  chartInstance: null
};

// API Endpoints
const API_AUTH_REGISTER = '/api/auth/register';
const API_AUTH_LOGIN = '/api/auth/login';
const API_KEYS = '/api/keys';
const API_KEYS_GENERATE = '/api/keys/generate';
const API_SAAS_DATA = '/api/v1/data';

// DOM Elements
const el = {
  // Navigation
  unauthNav: document.getElementById('unauthenticated-nav'),
  authNav: document.getElementById('authenticated-nav'),
  userDisplay: document.getElementById('user-email-display'),
  btnShowLogin: document.getElementById('btn-show-login'),
  btnShowRegister: document.getElementById('btn-show-register'),
  btnLogout: document.getElementById('btn-logout'),
  
  // Sections
  authSection: document.getElementById('auth-section'),
  dashboardSection: document.getElementById('dashboard-section'),
  
  // Auth Tab & Forms
  tabLogin: document.getElementById('tab-login'),
  tabRegister: document.getElementById('tab-register'),
  formLogin: document.getElementById('form-login'),
  formRegister: document.getElementById('form-register'),
  authAlert: document.getElementById('auth-alert'),
  loginEmail: document.getElementById('login-email'),
  
  // API Keys
  btnGenerateKey: document.getElementById('btn-generate-key'),
  keysListBody: document.getElementById('keys-list-body'),
  
  // Playground
  playgroundForm: document.getElementById('playground-form'),
  playApiKey: document.getElementById('play-api-key'),
  playCategory: document.getElementById('play-category'),
  playLimit: document.getElementById('play-limit'),
  playPage: document.getElementById('play-page'),
  consoleOutput: document.getElementById('console-output'),
  responseStatusBadge: document.getElementById('response-status-badge'),
  
  // Explorer
  tabDataTable: document.getElementById('tab-data-table'),
  tabDataChart: document.getElementById('tab-data-chart'),
  explorerTableView: document.getElementById('explorer-table-view'),
  explorerChartView: document.getElementById('explorer-chart-view'),
  saasDataBody: document.getElementById('saas-data-body'),
  
  // Pagination
  paginatedStart: document.getElementById('paginated-start'),
  paginatedEnd: document.getElementById('paginated-end'),
  paginatedTotal: document.getElementById('paginated-total'),
  btnPrevPage: document.getElementById('btn-prev-page'),
  btnNextPage: document.getElementById('btn-next-page'),
  
  // Toast
  toast: document.getElementById('toast'),
  toastMessage: document.getElementById('toast-message'),
  toastIcon: document.getElementById('toast-icon')
};

// Initial Setup
document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide Icons
  lucide.createIcons();
  
  // Bind Events
  bindEvents();
  
  // Check auth state on load
  checkAuth();
});

// Bind Event Listeners
function bindEvents() {
  // Auth navigation buttons
  el.btnShowLogin.addEventListener('click', () => switchAuthTab('login'));
  el.btnShowRegister.addEventListener('click', () => switchAuthTab('register'));
  el.tabLogin.addEventListener('click', () => switchAuthTab('login'));
  el.tabRegister.addEventListener('click', () => switchAuthTab('register'));
  
  // Auth Submit Forms
  el.formLogin.addEventListener('submit', handleLogin);
  el.formRegister.addEventListener('submit', handleRegister);
  el.btnLogout.addEventListener('click', handleLogout);
  
  // API Keys Generation
  el.btnGenerateKey.addEventListener('click', generateApiKey);
  
  // Playground form submit
  el.playgroundForm.addEventListener('submit', handlePlaygroundSubmit);
  
  // Explorer Tabs switching
  el.tabDataTable.addEventListener('click', () => switchExplorerTab('table'));
  el.tabDataChart.addEventListener('click', () => {
    switchExplorerTab('chart');
    renderChart();
  });
  
  // Pagination actions
  el.btnPrevPage.addEventListener('click', () => {
    if (state.currentPage > 1) {
      state.currentPage--;
      el.playPage.value = state.currentPage;
      fetchSaaSData();
    }
  });
  
  el.btnNextPage.addEventListener('click', () => {
    if (state.currentPage < state.totalPages) {
      state.currentPage++;
      el.playPage.value = state.currentPage;
      fetchSaaSData();
    }
  });
}

// Show Alert under Auth Card
function showAuthAlert(msg, type = 'error') {
  el.authAlert.className = `alert alert-${type}`;
  el.authAlert.textContent = msg;
  el.authAlert.classList.remove('hidden');
  setTimeout(() => el.authAlert.classList.add('hidden'), 5000);
}

// Switch between login & registration forms
function switchAuthTab(type) {
  if (type === 'login') {
    el.tabLogin.classList.add('active');
    el.tabRegister.classList.remove('active');
    el.formLogin.classList.remove('hidden');
    el.formRegister.classList.add('hidden');
  } else {
    el.tabLogin.classList.remove('active');
    el.tabRegister.classList.add('active');
    el.formLogin.classList.add('hidden');
    el.formRegister.classList.remove('hidden');
  }
}

// Switch between table & chart explorer tabs
function switchExplorerTab(tab) {
  if (tab === 'table') {
    el.tabDataTable.classList.add('active');
    el.tabDataChart.classList.remove('active');
    el.explorerTableView.classList.remove('hidden');
    el.explorerChartView.classList.add('hidden');
  } else {
    el.tabDataTable.classList.remove('active');
    el.tabDataChart.classList.add('active');
    el.explorerTableView.classList.add('hidden');
    el.explorerChartView.classList.remove('hidden');
  }
}

// Toast Notification utility
function showToast(message, type = 'info') {
  el.toastMessage.textContent = message;
  el.toast.className = `toast ${type}`;
  
  const iconName = type === 'success' ? 'check-circle' : type === 'error' ? 'alert-triangle' : 'info';
  el.toastIcon.setAttribute('data-lucide', iconName);
  lucide.createIcons();
  
  el.toast.classList.remove('hidden');
  
  setTimeout(() => {
    el.toast.classList.add('hidden');
  }, 4000);
}

// Check if user is authenticated and adjust UI
function checkAuth() {
  if (state.token) {
    el.unauthNav.classList.add('hidden');
    el.authNav.classList.remove('hidden');
    el.userDisplay.textContent = state.userEmail;
    el.authSection.classList.add('hidden');
    el.dashboardSection.classList.remove('hidden');
    
    // Fetch user keys
    fetchApiKeys();
  } else {
    el.unauthNav.classList.remove('hidden');
    el.authNav.classList.add('hidden');
    el.authSection.classList.remove('hidden');
    el.dashboardSection.classList.add('hidden');
  }
}

// Sign Up Handler
async function handleRegister(e) {
  e.preventDefault();
  const email = document.getElementById('register-email').value;
  const password = document.getElementById('register-password').value;
  
  try {
    const res = await fetch(API_AUTH_REGISTER, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Gagal melakukan registrasi');
    
    showAuthAlert('Registrasi berhasil! Silakan masuk.', 'success');
    switchAuthTab('login');
    el.loginEmail.value = email;
    showToast('Registrasi akun berhasil!', 'success');
  } catch (err) {
    showAuthAlert(err.message, 'error');
  }
}

// Login Handler
async function handleLogin(e) {
  e.preventDefault();
  const email = el.loginEmail.value;
  const password = document.getElementById('login-password').value;
  
  try {
    const res = await fetch(API_AUTH_LOGIN, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Kombinasi email atau sandi salah.');
    
    // Save to local storage
    state.token = data.token;
    state.userEmail = email;
    localStorage.setItem('token', data.token);
    localStorage.setItem('userEmail', email);
    
    checkAuth();
    showToast('Login berhasil! Selamat datang.', 'success');
  } catch (err) {
    showAuthAlert(err.message, 'error');
  }
}

// Logout Handler
function handleLogout() {
  state.token = null;
  state.userEmail = null;
  state.apiKeys = [];
  state.currentData = [];
  localStorage.removeItem('token');
  localStorage.removeItem('userEmail');
  
  // Reset forms
  el.formLogin.reset();
  el.formRegister.reset();
  
  checkAuth();
  showToast('Anda telah keluar.');
}

// Fetch user's API keys
async function fetchApiKeys() {
  try {
    const res = await fetch(API_KEYS, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${state.token}`
      }
    });
    
    const resJson = await res.json();
    if (!res.ok) throw new Error(resJson.error || 'Gagal mengambil API Key');
    
    state.apiKeys = resJson.data || [];
    renderApiKeys();
    populatePlaygroundKeys();
  } catch (err) {
    showToast(err.message, 'error');
  }
}

// Create new API Key
async function generateApiKey() {
  try {
    const res = await fetch(API_KEYS_GENERATE, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${state.token}`
      }
    });
    
    const resJson = await res.json();
    if (!res.ok) throw new Error(resJson.error || 'Gagal membuat API Key');
    
    showToast('API Key baru berhasil dibuat!', 'success');
    fetchApiKeys(); // Refresh key list
  } catch (err) {
    showToast(err.message, 'error');
  }
}

// Copy Text helper
function copyToClipboard(text) {
  navigator.clipboard.writeText(text).then(() => {
    showToast('Disalin ke papan klip!', 'success');
  }).catch(() => {
    showToast('Gagal menyalin teks.', 'error');
  });
}

// Render API Keys Table
function renderApiKeys() {
  if (state.apiKeys.length === 0) {
    el.keysListBody.innerHTML = `
      <tr>
        <td colspan="4" class="text-center text-muted">Belum ada API Key. Klik "Buat Key Baru" untuk memulai.</td>
      </tr>
    `;
    return;
  }
  
  el.keysListBody.innerHTML = state.apiKeys.map(key => {
    const dateFormatted = new Date(key.created_at).toLocaleDateString('id-ID', {
      day: 'numeric', month: 'short', year: 'numeric'
    });
    const statusBadge = key.status === 'active' 
      ? `<span class="badge badge-active">Aktif</span>` 
      : `<span class="badge badge-revoked">Dicabut</span>`;
      
    return `
      <tr>
        <td>
          <div class="token-container">
            <span class="token-val" id="token-${key.id}">${key.api_key}</span>
            <button class="btn-copy" onclick="copyToClipboard('${key.api_key}')" title="Salin API Key">
              <i data-lucide="copy"></i>
            </button>
          </div>
        </td>
        <td>${statusBadge}</td>
        <td>${dateFormatted}</td>
        <td>
          <button class="btn btn-secondary btn-sm" onclick="copyToClipboard('${key.api_key}')">
            Salin
          </button>
        </td>
      </tr>
    `;
  }).join('');
  
  lucide.createIcons();
}

// Populate API keys dropdown in Playground
function populatePlaygroundKeys() {
  const activeKeys = state.apiKeys.filter(k => k.status === 'active');
  
  if (activeKeys.length === 0) {
    el.playApiKey.innerHTML = `<option value="" disabled selected>Buat API Key aktif terlebih dahulu</option>`;
    return;
  }
  
  el.playApiKey.innerHTML = `
    <option value="" disabled selected>Pilih API Key Anda...</option>
    ${activeKeys.map(k => `<option value="${k.api_key}">${k.api_key.substring(0, 15)}...</option>`).join('')}
  `;
}

// Handle request submission from playground
function handlePlaygroundSubmit(e) {
  e.preventDefault();
  state.selectedApiKey = el.playApiKey.value;
  state.currentCategory = el.playCategory.value;
  state.limit = parseInt(el.playLimit.value) || 10;
  state.currentPage = parseInt(el.playPage.value) || 1;
  
  if (!state.selectedApiKey) {
    showToast('Silakan pilih API Key untuk pengujian!', 'error');
    return;
  }
  
  fetchSaaSData();
}

// Get the SaaS Data from Server
async function fetchSaaSData() {
  // Update UI console state to loading
  el.consoleOutput.textContent = '// Mengirim request data...';
  el.responseStatusBadge.className = 'response-status hidden';
  
  // Build query URL
  let queryUrl = `${API_SAAS_DATA}?page=${state.currentPage}&limit=${state.limit}`;
  if (state.currentCategory) {
    queryUrl += `&category=${state.currentCategory}`;
  }
  
  try {
    const start = Date.now();
    const res = await fetch(queryUrl, {
      method: 'GET',
      headers: {
        'x-api-key': state.selectedApiKey
      }
    });
    
    const latency = Date.now() - start;
    const resJson = await res.json();
    
    // Display status badge
    el.responseStatusBadge.textContent = `${res.status} ${res.statusText} (${latency}ms)`;
    el.responseStatusBadge.className = `response-status ${res.ok ? 'status-200' : 'status-error'}`;
    el.responseStatusBadge.classList.remove('hidden');
    
    // Output raw response to console view
    el.consoleOutput.textContent = JSON.stringify(resJson, null, 2);
    
    if (!res.ok) {
      throw new Error(resJson.error || 'Permintaan gagal dilakukan');
    }
    
    // Save state
    state.currentData = resJson.results || [];
    
    // Update pagination variables
    const totalData = resJson.total_data || 0;
    state.totalPages = Math.ceil(totalData / state.limit);
    
    // Render to Table and Chart
    renderDataTable(totalData);
    
    if (el.explorerChartView.classList.contains('hidden') === false) {
      renderChart();
    }
    
    showToast('Data SaaS berhasil dimuat!', 'success');
  } catch (err) {
    el.consoleOutput.textContent = `// ERROR:\n${err.message}`;
    state.currentData = [];
    renderDataTable(0);
    showToast(err.message, 'error');
  }
}

// Render SaaS data in Explorer table
function renderDataTable(totalData) {
  if (state.currentData.length === 0) {
    el.saasDataBody.innerHTML = `
      <tr>
        <td colspan="5" class="text-center text-muted">Tidak ada data ditemukan untuk kriteria pencarian ini.</td>
      </tr>
    `;
    
    el.paginatedStart.textContent = '0';
    el.paginatedEnd.textContent = '0';
    el.paginatedTotal.textContent = '0';
    el.btnPrevPage.disabled = true;
    el.btnNextPage.disabled = true;
    return;
  }
  
  el.saasDataBody.innerHTML = state.currentData.map(item => {
    // Dynamically format attributes & metrics
    let detailsHtml = '';
    
    if (item.category === 'Weather') {
      detailsHtml = `
        <div class="details-summary">
          <strong>Lokasi:</strong> ${item.attributes.location || '-'}, <strong>Precision:</strong> ${item.attributes.precision || '-'}<br/>
          <strong>Suhu:</strong> ${item.metrics.temperature || '-'}°C, <strong>Kelembaban:</strong> ${item.metrics.humidity || '-'}%, <strong>Tekanan:</strong> ${item.metrics.pressure || '-'} hPa
        </div>
      `;
    } else if (item.category === 'OpenRouter') {
      detailsHtml = `
        <div class="details-summary">
          <strong>Provider:</strong> ${item.attributes.provider || '-'}, <strong>Max Tokens:</strong> ${item.attributes.max_tokens || '-'}<br/>
          <strong>Latency:</strong> ${item.metrics.latency_ms || '-'}ms, <strong>Cost/1k:</strong> $${item.metrics.cost_per_1k || '-'}, <strong>Uptime:</strong> ${item.metrics.uptime || '-'}%
        </div>
      `;
    } else if (item.category === 'Finance') {
      detailsHtml = `
        <div class="details-summary">
          <strong>Symbol:</strong> ${item.attributes.symbol || '-'} (${item.attributes.exchange || '-'}), <strong>Sektor:</strong> ${item.attributes.sector || '-'}<br/>
          <strong>Price:</strong> $${item.metrics.price || '-'}, <strong>Change:</strong> ${item.metrics.change_percent || '-'}%, <strong>Volume:</strong> ${item.metrics.volume?.toLocaleString('id-ID') || '-'}
        </div>
      `;
    } else if (item.category === 'E-commerce') {
      detailsHtml = `
        <div class="details-summary">
          <strong>Brand:</strong> ${item.attributes.brand || '-'}, <strong>Model:</strong> ${item.attributes.model || '-'}<br/>
          <strong>Rating:</strong> ${item.metrics.rating || '-'}★, <strong>Stok:</strong> ${item.metrics.stock_count || '-'}, <strong>Return Rate:</strong> ${item.metrics.return_rate || '-'}%
        </div>
      `;
    } else if (item.category === 'SmartHome') {
      detailsHtml = `
        <div class="details-summary">
          <strong>Ruangan:</strong> ${item.attributes.room || '-'}, <strong>Protokol:</strong> ${item.attributes.protocol || '-'}<br/>
          <strong>Power:</strong> ${item.metrics.power_watts || item.metrics.battery_percent || '-'} W/%, <strong>Signal:</strong> ${item.metrics.signal_dbm || '-'} dBm
        </div>
      `;
    } else {
      detailsHtml = `<div class="details-summary">${JSON.stringify(item.attributes)} | ${JSON.stringify(item.metrics)}</div>`;
    }
    
    return `
      <tr>
        <td><strong>#${item.id}</strong></td>
        <td><strong>${item.name}</strong></td>
        <td><span class="badge badge-get">${item.category}</span></td>
        <td>${item.description || '-'}</td>
        <td>${detailsHtml}</td>
      </tr>
    `;
  }).join('');
  
  // Update pagination info
  const startIdx = (state.currentPage - 1) * state.limit + 1;
  const endIdx = startIdx + state.currentData.length - 1;
  
  el.paginatedStart.textContent = startIdx;
  el.paginatedEnd.textContent = endIdx;
  el.paginatedTotal.textContent = totalData;
  
  // Enable/Disable pagination buttons
  el.btnPrevPage.disabled = state.currentPage === 1;
  el.btnNextPage.disabled = state.currentPage >= state.totalPages;
}

// Render dynamic statistical analysis chart
function renderChart() {
  if (state.currentData.length === 0) return;
  
  const ctx = document.getElementById('analyticsChart').getContext('2d');
  
  // Destroy old instance if exists
  if (state.chartInstance) {
    state.chartInstance.destroy();
  }
  
  // Generate Chart Config dynamically based on Category
  let labels = state.currentData.map(item => item.name.length > 20 ? item.name.substring(0, 18) + '..' : item.name);
  let datasetLabel = '';
  let chartData = [];
  let backgroundColor = '';
  let borderColor = '';
  let secondChartData = [];
  let secondDatasetLabel = '';
  let secondBackgroundColor = '';
  let secondBorderColor = '';
  
  const firstItem = state.currentData[0];
  
  if (firstItem.category === 'Weather') {
    datasetLabel = 'Suhu (°C)';
    chartData = state.currentData.map(item => item.metrics.temperature || 0);
    backgroundColor = 'rgba(239, 68, 68, 0.2)';
    borderColor = 'rgba(239, 68, 68, 1)';
    
    secondDatasetLabel = 'Kelembaban (%)';
    secondChartData = state.currentData.map(item => item.metrics.humidity || 0);
    secondBackgroundColor = 'rgba(6, 182, 212, 0.2)';
    secondBorderColor = 'rgba(6, 182, 212, 1)';
  } else if (firstItem.category === 'OpenRouter') {
    datasetLabel = 'Latensi Inferensi (ms)';
    chartData = state.currentData.map(item => item.metrics.latency_ms || 0);
    backgroundColor = 'rgba(139, 92, 246, 0.2)';
    borderColor = 'rgba(139, 92, 246, 1)';
    
    secondDatasetLabel = 'Biaya per 1k Token ($ * 1000)';
    secondChartData = state.currentData.map(item => (item.metrics.cost_per_1k || 0) * 1000);
    secondBackgroundColor = 'rgba(236, 72, 153, 0.2)';
    secondBorderColor = 'rgba(236, 72, 153, 1)';
  } else if (firstItem.category === 'Finance') {
    datasetLabel = 'Harga Saham ($)';
    chartData = state.currentData.map(item => item.metrics.price || 0);
    backgroundColor = 'rgba(16, 185, 129, 0.2)';
    borderColor = 'rgba(16, 185, 129, 1)';
    
    secondDatasetLabel = 'Persentase Perubahan (%)';
    secondChartData = state.currentData.map(item => item.metrics.change_percent || 0);
    secondBackgroundColor = 'rgba(249, 115, 22, 0.2)';
    secondBorderColor = 'rgba(249, 115, 22, 1)';
  } else if (firstItem.category === 'E-commerce') {
    datasetLabel = 'Rating Produk (★)';
    chartData = state.currentData.map(item => item.metrics.rating || 0);
    backgroundColor = 'rgba(245, 158, 11, 0.2)';
    borderColor = 'rgba(245, 158, 11, 1)';
    
    secondDatasetLabel = 'Rasio Pengembalian (%)';
    secondChartData = state.currentData.map(item => item.metrics.return_rate || 0);
    secondBackgroundColor = 'rgba(239, 68, 68, 0.2)';
    secondBorderColor = 'rgba(239, 68, 68, 1)';
  } else if (firstItem.category === 'SmartHome') {
    datasetLabel = 'Kekuatan Sinyal (dBm)';
    chartData = state.currentData.map(item => item.metrics.signal_dbm || 0);
    backgroundColor = 'rgba(99, 102, 241, 0.2)';
    borderColor = 'rgba(99, 102, 241, 1)';
    
    secondDatasetLabel = 'Daya Listrik (W)';
    secondChartData = state.currentData.map(item => item.metrics.power_watts || 0);
    secondBackgroundColor = 'rgba(16, 185, 129, 0.2)';
    secondBorderColor = 'rgba(16, 185, 129, 1)';
  } else {
    // Default fallback
    datasetLabel = 'Metrik Terukur';
    chartData = state.currentData.map((_, i) => i + 1);
    backgroundColor = 'rgba(99, 102, 241, 0.2)';
    borderColor = 'rgba(99, 102, 241, 1)';
  }
  
  const datasets = [
    {
      label: datasetLabel,
      data: chartData,
      backgroundColor: backgroundColor,
      borderColor: borderColor,
      borderWidth: 2,
      borderRadius: 4
    }
  ];
  
  if (secondChartData.length > 0) {
    datasets.push({
      label: secondDatasetLabel,
      data: secondChartData,
      backgroundColor: secondBackgroundColor,
      borderColor: secondBorderColor,
      borderWidth: 2,
      borderRadius: 4
    });
  }
  
  state.chartInstance = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: labels,
      datasets: datasets
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          labels: {
            color: '#9ca3af',
            font: { family: 'Plus Jakarta Sans', weight: '600' }
          }
        }
      },
      scales: {
        x: {
          grid: { color: 'rgba(255, 255, 255, 0.05)' },
          ticks: { color: '#9ca3af' }
        },
        y: {
          grid: { color: 'rgba(255, 255, 255, 0.05)' },
          ticks: { color: '#9ca3af' }
        }
      }
    }
  });
}
