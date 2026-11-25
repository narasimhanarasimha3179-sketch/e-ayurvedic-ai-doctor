const assert = require('assert');
const { EventEmitter } = require('events');
const { seedInitialData } = require('../dist/services/seed.service');
const app = require('../dist/app').default;

function makeRequest(endpoint, method = 'GET', body = null, token = null) {
  return new Promise((resolve, reject) => {
    const req = new EventEmitter();
    req.method = method;
    req.url = `/api/v1${endpoint}`;
    req.headers = {
      'content-type': 'application/json',
      'host': 'localhost',
    };
    if (token) {
      req.headers['authorization'] = `Bearer ${token}`;
    }
    req.connection = { remoteAddress: '127.0.0.1' };
    req.socket = req.connection;
    req.ip = '127.0.0.1';
    req.body = body || {};

    const res = {
      statusCode: 200,
      headers: {},
      setHeader(k, v) {
        this.headers[k.toLowerCase()] = v;
      },
      getHeader(k) {
        return this.headers[k.toLowerCase()];
      },
      status(code) {
        this.statusCode = code;
        return this;
      },
      json(payload) {
        resolve({ status: this.statusCode, data: payload });
      },
      send(payload) {
        if (typeof payload === 'object') {
          resolve({ status: this.statusCode, data: payload });
        } else {
          try {
            resolve({ status: this.statusCode, data: JSON.parse(payload) });
          } catch {
            resolve({ status: this.statusCode, data: payload });
          }
        }
      },
      end(payload) {
        if (payload) this.send(payload);
        else resolve({ status: this.statusCode, data: null });
      },
    };

    try {
      app(req, res);
      if (body) {
        req.emit('data', Buffer.from(JSON.stringify(body)));
      }
      req.emit('end');
    } catch (e) {
      reject(e);
    }
  });
}

async function runIntegrationTests() {
  console.log('--- STARTING BACKEND REST API INTEGRATION TESTS ---');

  // Seed DB records
  await seedInitialData();

  // 1. Health check
  console.log('\nTesting /health:');
  const health = await makeRequest('/health');
  assert.strictEqual(health.status, 200);
  assert.strictEqual(health.data.status, 'healthy');
  console.log('✅ Health check endpoint verified.');

  // 2. Admin Login
  console.log('\nTesting /auth/login (Admin):');
  const adminLogin = await makeRequest('/auth/login', 'POST', {
    email: 'admin@e-ayurveda.health',
    password: 'AdminStrongSecurePassword2026!',
  });
  assert.strictEqual(adminLogin.status, 200);
  assert.ok(adminLogin.data.data.accessToken, 'Access token must be returned');
  assert.strictEqual(adminLogin.data.data.user.role, 'admin');
  const adminToken = adminLogin.data.data.accessToken;
  console.log('✅ Admin login verified.');

  // 3. Admin Dashboard Metrics (Calculated from real DB records)
  console.log('\nTesting /admin/dashboard:');
  const dashboard = await makeRequest('/admin/dashboard', 'GET', null, adminToken);
  assert.strictEqual(dashboard.status, 200);
  assert.ok(dashboard.data.data.users.verifiedDoctors >= 2, 'Must have at least 2 verified doctors');
  assert.ok(dashboard.data.data.knowledgeBase.totalMedicines >= 4, 'Must have medicines in catalog');
  console.log(
    `✅ Admin dashboard verified: ${dashboard.data.data.users.verifiedDoctors} verified doctors, ${dashboard.data.data.knowledgeBase.totalMedicines} medicines.`
  );

  // 4. Public Doctor Directory
  console.log('\nTesting /doctors directory:');
  const docs = await makeRequest('/doctors');
  assert.strictEqual(docs.status, 200);
  assert.ok(docs.data.data.length >= 2, 'Verified doctors must be publicly listed');
  console.log(`✅ Doctor directory verified: ${docs.data.data.length} doctors found.`);

  // 5. Patient Registration
  console.log('\nTesting /auth/register/patient:');
  const testEmail = `test.patient.${Date.now()}@example.com`;
  const regRes = await makeRequest('/auth/register/patient', 'POST', {
    email: testEmail,
    password: 'StrongPassword123!',
    firstName: 'Siddharth',
    lastName: 'Rao',
    phoneNumber: '+91 99887 76655',
  });
  assert.strictEqual(regRes.status, 201);
  assert.strictEqual(regRes.data.data.user.role, 'patient');
  const patientToken = regRes.data.data.accessToken;
  console.log('✅ Patient registration verified.');

  // 6. Prakriti Assessment Calculation
  console.log('\nTesting /prakriti/calculate:');
  const prakritiAnswers = [
    { questionId: 'body_frame', selectedOption: 'p1', doshaImpact: 'Pitta' },
    { questionId: 'skin_texture', selectedOption: 'p2', doshaImpact: 'Pitta' },
    { questionId: 'hair_type', selectedOption: 'p3', doshaImpact: 'Pitta' },
    { questionId: 'appetite_digestion', selectedOption: 'p4', doshaImpact: 'Pitta' },
    { questionId: 'weather_preference', selectedOption: 'p5', doshaImpact: 'Pitta' },
  ];
  const prakritiRes = await makeRequest('/prakriti/calculate', 'POST', { answers: prakritiAnswers }, patientToken);
  assert.strictEqual(prakritiRes.status, 200);
  assert.strictEqual(prakritiRes.data.data.result.primaryDosha, 'Pitta');
  console.log(`✅ Prakriti assessment endpoint verified: Primary Dosha ${prakritiRes.data.data.result.primaryDosha}.`);

  // 7. AI Chat: Emergency Red Flag Detection
  console.log('\nTesting /ai/chat (Emergency Red Flag Detection):');
  const emergencyChat = await makeRequest('/ai/chat', 'POST', {
    message: 'I have severe chest pain and difficulty breathing since morning',
  });
  assert.strictEqual(emergencyChat.status, 200);
  assert.strictEqual(emergencyChat.data.data.isRedFlagEscalation, true);
  assert.ok(emergencyChat.data.data.message.includes('CRITICAL ALERT'));
  console.log('✅ AI emergency symptom red-flag detection verified.');

  // 8. AI Chat: Classical RAG Knowledge Response
  console.log('\nTesting /ai/chat (Grounded RAG Response):');
  const ragChat = await makeRequest('/ai/chat', 'POST', {
    message: 'What is the classical daily routine Dinacharya recommended in Charaka Samhita?',
  });
  assert.strictEqual(ragChat.status, 200);
  assert.strictEqual(ragChat.data.data.isRedFlagEscalation, false);
  assert.ok(ragChat.data.data.citations.length > 0, 'Must include classical text citations');
  assert.ok(ragChat.data.data.disclaimer, 'Must include medical safety disclaimer');
  console.log(`✅ AI RAG response verified with ${ragChat.data.data.citations.length} classical citation(s).`);

  // 9. Catalog: Medicines and Plants
  console.log('\nTesting /catalog/medicines and /catalog/plants:');
  const meds = await makeRequest('/catalog/medicines');
  assert.strictEqual(meds.status, 200);
  assert.ok(meds.data.data.length >= 4);

  const plants = await makeRequest('/catalog/plants');
  assert.strictEqual(plants.status, 200);
  assert.ok(plants.data.data.length >= 3);
  console.log(`✅ Catalog verified: ${meds.data.data.length} medicines, ${plants.data.data.length} medicinal plants.`);

  console.log('\n======================================================');
  console.log('🎉 ALL REST API INTEGRATION TESTS PASSED SUCCESSFULLY!');
  console.log('======================================================');
}

runIntegrationTests().catch((err) => {
  console.error('❌ Integration test failure:', err);
  process.exit(1);
});
