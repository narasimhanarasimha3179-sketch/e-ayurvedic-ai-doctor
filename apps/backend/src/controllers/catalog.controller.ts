import { Request, Response } from 'express';
import { dbStore } from '../services/store.service';

export class CatalogController {
  public static async listMedicines(req: Request, res: Response): Promise<void> {
    const { search, formulation } = req.query;
    let list = await dbStore.medicines.find();

    if (formulation) {
      list = list.filter((m) => m.formulationType === formulation);
    }

    if (search) {
      const q = search.toString().toLowerCase();
      list = list.filter(
        (m) =>
          m.name.toLowerCase().includes(q) ||
          m.commonName?.toLowerCase().includes(q) ||
          m.classicalIndications?.some((ci: string) => ci.toLowerCase().includes(q))
      );
    }

    res.status(200).json({ success: true, data: list, total: list.length, timestamp: new Date().toISOString() });
  }

  public static async getMedicineById(req: Request, res: Response): Promise<void> {
    const med = await dbStore.medicines.findById(req.params.id);
    if (!med) {
      res.status(404).json({ success: false, message: 'Medicine not found', timestamp: new Date().toISOString() });
      return;
    }
    res.status(200).json({ success: true, data: med, timestamp: new Date().toISOString() });
  }

  public static async listPlants(req: Request, res: Response): Promise<void> {
    const { search } = req.query;
    let list = await dbStore.medicinalPlants.find();

    if (search) {
      const q = search.toString().toLowerCase();
      list = list.filter(
        (p) =>
          p.botanicalName.toLowerCase().includes(q) ||
          p.sanskritName.toLowerCase().includes(q) ||
          p.commonNames?.some((cn: string) => cn.toLowerCase().includes(q))
      );
    }

    res.status(200).json({ success: true, data: list, total: list.length, timestamp: new Date().toISOString() });
  }

  public static async getPlantById(req: Request, res: Response): Promise<void> {
    const plant = await dbStore.medicinalPlants.findById(req.params.id);
    if (!plant) {
      res.status(404).json({ success: false, message: 'Plant not found', timestamp: new Date().toISOString() });
      return;
    }
    res.status(200).json({ success: true, data: plant, timestamp: new Date().toISOString() });
  }

  public static async listArticles(req: Request, res: Response): Promise<void> {
    const { category } = req.query;
    let list = await dbStore.articles.find({ isPublished: true });

    if (category) {
      list = list.filter((a) => a.category === category);
    }

    res.status(200).json({ success: true, data: list, total: list.length, timestamp: new Date().toISOString() });
  }

  public static async getArticleBySlug(req: Request, res: Response): Promise<void> {
    const article = await dbStore.articles.findOne({ slug: req.params.slug });
    if (!article) {
      res.status(404).json({ success: false, message: 'Article not found', timestamp: new Date().toISOString() });
      return;
    }
    res.status(200).json({ success: true, data: article, timestamp: new Date().toISOString() });
  }
}
