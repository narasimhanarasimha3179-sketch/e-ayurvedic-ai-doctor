"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.dbStore = exports.JsonCollection = void 0;
var _fs = _interopRequireDefault(require("fs"));
var _path = _interopRequireDefault(require("path"));
var _crypto = _interopRequireDefault(require("crypto"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
const DATA_DIR = _path.default.resolve(__dirname, '../../data');
if (!_fs.default.existsSync(DATA_DIR)) {
  _fs.default.mkdirSync(DATA_DIR, {
    recursive: true
  });
}
class JsonCollection {
  cache = [];
  isLoaded = false;
  constructor(collectionName) {
    this.collectionName = collectionName;
    this.filePath = _path.default.join(DATA_DIR, `${collectionName}.json`);
    this.load();
  }
  load() {
    try {
      if (_fs.default.existsSync(this.filePath)) {
        const raw = _fs.default.readFileSync(this.filePath, 'utf-8');
        this.cache = JSON.parse(raw);
      } else {
        this.cache = [];
        this.save();
      }
    } catch (e) {
      this.cache = [];
    }
    this.isLoaded = true;
  }
  save() {
    try {
      _fs.default.writeFileSync(this.filePath, JSON.stringify(this.cache, null, 2), 'utf-8');
    } catch (e) {
      console.error(`[Store] Error saving collection ${this.collectionName}:`, e);
    }
  }
  async create(data) {
    const now = new Date().toISOString();
    const id = data._id || _crypto.default.randomUUID();
    const entity = {
      ...data,
      _id: id.toString(),
      createdAt: now,
      updatedAt: now
    };
    this.cache.push(entity);
    this.save();
    return entity;
  }
  async find(filter = {}) {
    return this.cache.filter(item => {
      for (const [key, val] of Object.entries(filter)) {
        if (val !== undefined && item[key] !== val) {
          return false;
        }
      }
      return true;
    });
  }
  async findOne(filter) {
    const list = await this.find(filter);
    return list.length > 0 ? list[0] : null;
  }
  async findById(id) {
    return this.cache.find(i => i._id.toString() === id.toString()) || null;
  }
  async findByIdAndUpdate(id, update) {
    const idx = this.cache.findIndex(i => i._id.toString() === id.toString());
    if (idx === -1) return null;
    const existing = this.cache[idx];
    const updated = {
      ...existing,
      ...update,
      _id: existing._id,
      updatedAt: new Date().toISOString()
    };
    this.cache[idx] = updated;
    this.save();
    return updated;
  }
  async deleteById(id) {
    const beforeLen = this.cache.length;
    this.cache = this.cache.filter(i => i._id.toString() !== id.toString());
    if (this.cache.length !== beforeLen) {
      this.save();
      return true;
    }
    return false;
  }
  async count(filter = {}) {
    const list = await this.find(filter);
    return list.length;
  }
}

// 22 Collections instances
exports.JsonCollection = JsonCollection;
const dbStore = exports.dbStore = {
  users: new JsonCollection('users'),
  patientProfiles: new JsonCollection('patientProfiles'),
  doctorProfiles: new JsonCollection('doctorProfiles'),
  doctorVerifications: new JsonCollection('doctorVerifications'),
  doctorAvailability: new JsonCollection('doctorAvailability'),
  appointments: new JsonCollection('appointments'),
  consultations: new JsonCollection('consultations'),
  videoSessions: new JsonCollection('videoSessions'),
  medicalRecords: new JsonCollection('medicalRecords'),
  chatSessions: new JsonCollection('chatSessions'),
  prakritiAssessments: new JsonCollection('prakritiAssessments'),
  symptomAssessments: new JsonCollection('symptomAssessments'),
  medicines: new JsonCollection('medicines'),
  medicinalPlants: new JsonCollection('medicinalPlants'),
  knowledgeDocuments: new JsonCollection('knowledgeDocuments'),
  knowledgeChunks: new JsonCollection('knowledgeChunks'),
  notifications: new JsonCollection('notifications'),
  articles: new JsonCollection('articles'),
  payments: new JsonCollection('payments'),
  feedback: new JsonCollection('feedback'),
  complaints: new JsonCollection('complaints'),
  auditLogs: new JsonCollection('auditLogs')
};