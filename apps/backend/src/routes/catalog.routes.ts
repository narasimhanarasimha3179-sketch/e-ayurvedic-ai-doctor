import { Router } from 'express';
import { CatalogController } from '../controllers/catalog.controller';

const router = Router();

router.get('/medicines', CatalogController.listMedicines);
router.get('/medicines/:id', CatalogController.getMedicineById);
router.get('/plants', CatalogController.listPlants);
router.get('/plants/:id', CatalogController.getPlantById);
router.get('/articles', CatalogController.listArticles);
router.get('/articles/:slug', CatalogController.getArticleBySlug);

export default router;
