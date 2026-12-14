/**
 * Script de testing para verificar conexión AWS
 * 
 * Ejecutar: node test-aws-connection.js
 * Verifica: credenciales, Polly y SES
 */

// Cargar variables de entorno desde .env.local
require('dotenv').config({ path: '.env.local' });

const { PollyClient, SynthesizeSpeechCommand } = require('@aws-sdk/client-polly');
const { SESClient, GetSendQuotaCommand } = require('@aws-sdk/client-ses');
const { STSClient, GetCallerIdentityCommand } = require('@aws-sdk/client-sts');

const colors = {
  reset: '\x1b[0m',
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  cyan: '\x1b[36m',
  bold: '\x1b[1m',
};

async function testPolly() {
  console.log(`\n${colors.cyan}${colors.bold}Testing Amazon Polly...${colors.reset}`);
  
  try {
    const pollyClient = new PollyClient({
      region: process.env.POLLY_REGION || 'us-east-2',
    });

    const command = new SynthesizeSpeechCommand({
      Engine: 'standard',
      VoiceId: 'Mia',
      LanguageCode: 'es-MX',
      OutputFormat: 'mp3',
      Text: 'Hola, soy Pasito. Esta es una prueba.',
      TextType: 'text',
    });

    const response = await pollyClient.send(command);

    if (response.AudioStream) {
      console.log(`${colors.green}✓ Polly funciona correctamente${colors.reset}`);
      console.log(`  Voice: Mia (es-MX)`);
      console.log(`  Engine: standard`);
      console.log(`  Audio stream received: YES`);
      return true;
    } else {
      console.log(`${colors.red}✗ No se recibió audio stream${colors.reset}`);
      return false;
    }
  } catch (error) {
    console.log(`${colors.red}✗ Error en Polly${colors.reset}`);
    console.log(`  ${error.message}`);
    
    if (error.name === 'CredentialsProviderError') {
      console.log(`\n${colors.yellow}Sugerencia: Ejecuta 'aws configure --profile pasito-dev'${colors.reset}`);
    } else if (error.name === 'UnrecognizedClientException') {
      console.log(`\n${colors.yellow}Sugerencia: Verifica tus credenciales AWS${colors.reset}`);
    } else if (error.name === 'AccessDeniedException') {
      console.log(`\n${colors.yellow}Sugerencia: El usuario no tiene permisos para Polly${colors.reset}`);
      console.log(`  Agrega la política: AmazonPollyFullAccess${colors.reset}`);
    }
    
    return false;
  }
}

async function testSES() {
  console.log(`\n${colors.cyan}${colors.bold}Testing Amazon SES...${colors.reset}`);
  
  try {
    const sesClient = new SESClient({
      region: process.env.SES_REGION || 'us-east-2',
    });

    // Solo verificar que podemos conectar (no enviar email de prueba)
    const command = new GetSendQuotaCommand({});
    const response = await sesClient.send(command);

    console.log(`${colors.green}✓ SES funciona correctamente${colors.reset}`);
    console.log(`  Max 24 Hour Send: ${response.Max24HourSend || 'N/A'}`);
    console.log(`  Max Send Rate: ${response.MaxSendRate || 'N/A'}/second`);
    console.log(`  Sent Last 24h: ${response.SentLast24Hours || '0'}`);
    
    if (response.Max24HourSend && response.Max24HourSend < 50000) {
      console.log(`\n${colors.yellow}  ⚠️  SES está en Sandbox mode${colors.reset}`);
      console.log(`     Solo puedes enviar a emails verificados.`);
      console.log(`     Request production access en AWS Console para enviar a cualquier dirección.`);
    }
    
    return true;
  } catch (error) {
    console.log(`${colors.red}✗ Error en SES${colors.reset}`);
    console.log(`  ${error.message}`);
    
    if (error.name === 'AccessDeniedException') {
      console.log(`\n${colors.yellow}Sugerencia: El usuario no tiene permisos para SES${colors.reset}`);
      console.log(`  Agrega la política: AmazonSESFullAccess${colors.reset}`);
    }
    
    return false;
  }
}

async function testCredentials() {
  console.log(`\n${colors.cyan}${colors.bold}Testing AWS Credentials...${colors.reset}`);
  
  try {
    const stsClient = new STSClient({
      region: process.env.AWS_REGION || 'us-east-2',
    });

    const command = new GetCallerIdentityCommand({});
    const response = await stsClient.send(command);

    console.log(`${colors.green}✓ Credenciales válidas${colors.reset}`);
    console.log(`  Account: ${response.Account}`);
    console.log(`  User ID: ${response.UserId}`);
    console.log(`  ARN: ${response.Arn}`);
    return true;
  } catch (error) {
    console.log(`${colors.red}✗ Error con credenciales${colors.reset}`);
    console.log(`  ${error.message}`);
    return false;
  }
}

async function main() {
  console.log(`${colors.bold}${colors.cyan}\n=================================`);
  console.log('  AWS Connection Test');
  console.log('  Pasito - Testing Suite');
  console.log(`===================================${colors.reset}\n`);

  // Verificar variables de entorno
  console.log(`${colors.bold}Environment Variables:${colors.reset}`);
  console.log(`  AWS_REGION: ${process.env.AWS_REGION || 'NOT SET'}`);
  console.log(`  POLLY_REGION: ${process.env.POLLY_REGION || 'NOT SET'}`);
  console.log(`  SES_REGION: ${process.env.SES_REGION || 'NOT SET'}`);
  console.log(`  AWS_PROFILE: ${process.env.AWS_PROFILE || 'NOT SET'}`);

  let passed = 0;
  let failed = 0;

  // Test 1: Credentials
  if (await testCredentials()) {
    passed++;
  } else {
    failed++;
  }

  // Test 2: Polly
  if (await testPolly()) {
    passed++;
  } else {
    failed++;
  }

  // Test 3: SES
  if (await testSES()) {
    passed++;
  } else {
    failed++;
  }

  // Resumen
  console.log(`\n${colors.bold}${colors.cyan}==================================`);
  console.log('  RESUMEN');
  console.log(`===================================${colors.reset}\n`);

  console.log(`Total tests: ${passed + failed}`);
  console.log(`${colors.green}Pasaron: ${passed}${colors.reset}`);
  console.log(`${colors.red}Fallaron: ${failed}${colors.reset}\n`);

  if (failed === 0) {
    console.log(`${colors.green}${colors.bold}✓ Todos los tests pasaron${colors.reset}`);
    console.log(`\n${colors.cyan}Tu aplicación está lista para usar audio y enviar emails.${colors.reset}\n`);
    process.exit(0);
  } else {
    console.log(`${colors.red}${colors.bold}✗ Algunos tests fallaron${colors.reset}`);
    console.log(`\n${colors.yellow}Revisa los errores arriba y sigue las sugerencias.${colors.reset}`);
    console.log(`${colors.yellow}Consulta AWS-CREDENTIALS-SETUP.md para más ayuda.${colors.reset}\n`);
    process.exit(1);
  }
}

// Manejar errores no capturados
process.on('unhandledRejection', (error) => {
  console.error(`\n${colors.red}${colors.bold}Error no manejado:${colors.reset}`, error);
  process.exit(1);
});

main();
