/**
 * Script de testing automatizado para verificar rutas
 * 
 * Ejecutar: node test-routes.js
 * Requiere: servidor Next.js corriendo en http://localhost:3000
 */

const http = require('http');

// Colores para output
const colors = {
  reset: '\x1b[0m',
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  cyan: '\x1b[36m',
  bold: '\x1b[1m',
};

// Rutas a testear
const routes = [
  { path: '/', description: 'Página principal' },
  { path: '/guides', description: 'Listado de guías' },
  { path: '/guide/course-registration', description: 'Guía: Inscripción a curso' },
  { path: '/guide/appointment-request', description: 'Guía: Solicitud de cita' },
  { path: '/guide/document-download', description: 'Guía: Descarga de documento' },
  { path: '/contacto', description: 'Formulario de contacto' },
];

// APIs a testear
const apis = [
  {
    method: 'GET',
    path: '/api/speech',
    description: 'API Speech - GET no permitido',
    expectedStatus: 405,
  },
  {
    method: 'GET',
    path: '/api/contact',
    description: 'API Contact - GET no permitido',
    expectedStatus: 405,
  },
];

let passed = 0;
let failed = 0;

/**
 * Hacer request HTTP
 */
function makeRequest(method, path) {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: 'localhost',
      port: 3000,
      path: path,
      method: method,
      timeout: 5000,
    };

    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => {
        data += chunk;
      });
      res.on('end', () => {
        resolve({
          status: res.statusCode,
          headers: res.headers,
          body: data,
        });
      });
    });

    req.on('error', (error) => {
      reject(error);
    });

    req.on('timeout', () => {
      req.destroy();
      reject(new Error('Request timeout'));
    });

    req.end();
  });
}

/**
 * Testear una ruta
 */
async function testRoute(route) {
  try {
    const response = await makeRequest('GET', route.path);

    if (response.status === 200) {
      console.log(
        `${colors.green}✓${colors.reset} ${colors.bold}${route.description}${colors.reset}`
      );
      console.log(`  ${colors.cyan}${route.path}${colors.reset} → ${response.status}`);
      passed++;
      return true;
    } else {
      console.log(
        `${colors.red}✗${colors.reset} ${colors.bold}${route.description}${colors.reset}`
      );
      console.log(
        `  ${colors.cyan}${route.path}${colors.reset} → ${colors.red}${response.status}${colors.reset} (esperaba 200)`
      );
      failed++;
      return false;
    }
  } catch (error) {
    console.log(
      `${colors.red}✗${colors.reset} ${colors.bold}${route.description}${colors.reset}`
    );
    console.log(`  ${colors.cyan}${route.path}${colors.reset} → ${colors.red}${error.message}${colors.reset}`);
    failed++;
    return false;
  }
}

/**
 * Testear un endpoint API
 */
async function testAPI(api) {
  try {
    const response = await makeRequest(api.method, api.path);

    if (response.status === api.expectedStatus) {
      console.log(
        `${colors.green}✓${colors.reset} ${colors.bold}${api.description}${colors.reset}`
      );
      console.log(
        `  ${colors.cyan}${api.method} ${api.path}${colors.reset} → ${response.status}`
      );
      passed++;
      return true;
    } else {
      console.log(
        `${colors.red}✗${colors.reset} ${colors.bold}${api.description}${colors.reset}`
      );
      console.log(
        `  ${colors.cyan}${api.method} ${api.path}${colors.reset} → ${colors.red}${response.status}${colors.reset} (esperaba ${api.expectedStatus})`
      );
      failed++;
      return false;
    }
  } catch (error) {
    console.log(
      `${colors.red}✗${colors.reset} ${colors.bold}${api.description}${colors.reset}`
    );
    console.log(
      `  ${colors.cyan}${api.method} ${api.path}${colors.reset} → ${colors.red}${error.message}${colors.reset}`
    );
    failed++;
    return false;
  }
}

/**
 * Verificar que el servidor está corriendo
 */
async function checkServer() {
  try {
    await makeRequest('GET', '/');
    return true;
  } catch (error) {
    console.log(
      `${colors.red}${colors.bold}ERROR: Servidor no disponible en http://localhost:3000${colors.reset}`
    );
    console.log(`${colors.yellow}Por favor, ejecuta: npm run dev${colors.reset}\n`);
    return false;
  }
}

/**
 * Main
 */
async function main() {
  console.log(`${colors.bold}${colors.cyan}\n=================================`);
  console.log('  PASITO - Testing de Rutas');
  console.log(`==================================${colors.reset}\n`);

  // Verificar servidor
  const serverRunning = await checkServer();
  if (!serverRunning) {
    process.exit(1);
  }

  // Testear rutas principales
  console.log(`${colors.bold}📄 Testeando páginas...${colors.reset}\n`);
  for (const route of routes) {
    await testRoute(route);
    console.log(''); // Espacio entre tests
  }

  // Testear APIs
  console.log(`${colors.bold}🔌 Testeando APIs...${colors.reset}\n`);
  for (const api of apis) {
    await testAPI(api);
    console.log(''); // Espacio entre tests
  }

  // Resumen
  console.log(`${colors.bold}${colors.cyan}==================================`);
  console.log('  RESUMEN');
  console.log(`==================================${colors.reset}\n`);

  const total = passed + failed;
  const percentage = ((passed / total) * 100).toFixed(1);

  console.log(`Total tests: ${total}`);
  console.log(`${colors.green}Pasaron: ${passed}${colors.reset}`);
  console.log(`${colors.red}Fallaron: ${failed}${colors.reset}`);
  console.log(`Porcentaje: ${percentage}%\n`);

  if (failed === 0) {
    console.log(`${colors.green}${colors.bold}✓ Todos los tests pasaron${colors.reset}\n`);
    process.exit(0);
  } else {
    console.log(
      `${colors.red}${colors.bold}✗ Algunos tests fallaron${colors.reset}`
    );
    console.log(
      `${colors.yellow}Revisa los errores arriba y verifica la configuración${colors.reset}\n`
    );
    process.exit(1);
  }
}

main();
