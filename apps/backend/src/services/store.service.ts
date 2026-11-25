import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import mongoose from 'mongoose';
import { env } from '../config/env';

export interface BaseEntity {
  _id: string;
  createdAt: string;
  updatedAt: string;
  [key: string]: any;
}

const DATA_DIR = path.resolve(__dirname, '../../data');
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

export class JsonCollection<T extends BaseEntity> {
  private filePath: string;
  private cache: T[] = [];
  private isLoaded = false;

  constructor(public collectionName: string) {
    this.filePath = path.join(DATA_DIR, `${collectionName}.json`);
    this.load();
  }

  private load(): void {
    try {
      if (fs.existsSync(this.filePath)) {
        const raw = fs.readFileSync(this.filePath, 'utf-8');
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

  private save(): void {
    try {
      fs.writeFileSync(this.filePath, JSON.stringify(this.cache, null, 2), 'utf-8');
    } catch (e) {
      console.error(`[Store] Error saving collection ${this.collectionName}:`, e);
    }
  }

  public async create(data: Partial<T>): Promise<T> {
    const now = new Date().toISOString();
    const id = (data as any)._id || crypto.randomUUID();
    const entity = {
      ...data,
      _id: id.toString(),
      createdAt: now,
      updatedAt: now,
    } as T;

    this.cache.push(entity);
    this.save();
    return entity;
  }

  public async find(filter: Record<string, any> = {}): Promise<T[]> {
    return this.cache.filter((item) => {
      for (const [key, val] of Object.entries(filter)) {
        if (val !== undefined && item[key] !== val) {
          return false;
        }
      }
      return true;
    });
  }

  public async findOne(filter: Record<string, any>): Promise<T | null> {
    const list = await this.find(filter);
    return list.length > 0 ? list[0] : null;
  }

  public async findById(id: string): Promise<T | null> {
    return this.cache.find((i) => i._id.toString() === id.toString()) || null;
  }

  public async findByIdAndUpdate(id: string, update: Partial<T>): Promise<T | null> {
    const idx = this.cache.findIndex((i) => i._id.toString() === id.toString());
    if (idx === -1) return null;

    const existing = this.cache[idx];
    const updated = {
      ...existing,
      ...update,
      _id: existing._id,
      updatedAt: new Date().toISOString(),
    };
    this.cache[idx] = updated;
    this.save();
    return updated;
  }

  public async deleteById(id: string): Promise<boolean> {
    const beforeLen = this.cache.length;
    this.cache = this.cache.filter((i) => i._id.toString() !== id.toString());
    if (this.cache.length !== beforeLen) {
      this.save();
      return true;
    }
    return false;
  }

  public async count(filter: Record<string, any> = {}): Promise<number> {
    const list = await this.find(filter);
    return list.length;
  }
}

// 22 Collections instances
export const dbStore = {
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
  auditLogs: new JsonCollection('auditLogs'),
};
