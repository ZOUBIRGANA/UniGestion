const router = require('express').Router();
const { body } = require('express-validator');
const asyncHandler = require('../utils/asyncHandler');
const { authentifier, autoriser } = require('../middlewares/auth');
const upload = require('../middlewares/upload');
const { verifier, id, authRegister, authLogin } = require('../validators');
const auth = require('../controllers/authController');
const crud = require('../controllers/crudController');
const models = require('../models');

router.get('/health', (_req, res) => res.json({ status: 'OK', service: 'universite-api' }));
router.get('/roles', asyncHandler(crud.list(models.Role)));
router.post('/auth/inscription', authRegister, verifier, asyncHandler(auth.inscription));
router.post('/auth/connexion', authLogin, verifier, asyncHandler(auth.connexion));
router.get('/auth/moi', authentifier, asyncHandler(auth.moi));

const avecUtilisateur = (model, as) => ({ model, as, include: [{ model: models.Utilisateur, as: 'utilisateur' }] });

const resources = [
  ['utilisateurs', models.Utilisateur, [{ model: models.Role, as: 'role' }], true],
  ['etudiants', models.Etudiant, [{ model: models.Utilisateur, as: 'utilisateur' }], true],
  ['professeurs', models.Professeur, [{ model: models.Utilisateur, as: 'utilisateur' }, { model: models.Departement, as: 'departement' }], true],
  ['departements', models.Departement, [], true],
  ['cours', models.Cours, [avecUtilisateur(models.Professeur, 'professeur'), { model: models.Departement, as: 'departement' }], false],
  ['inscriptions', models.Inscription, [avecUtilisateur(models.Etudiant, 'etudiant'), { model: models.Cours, as: 'cours' }, { model: models.Note, as: 'note' }], false],
  ['notes', models.Note, [{
    model: models.Inscription,
    as: 'inscription',
    include: [avecUtilisateur(models.Etudiant, 'etudiant'), { model: models.Cours, as: 'cours' }]
  }], false]
];

for (const [name, Model, includes, image] of resources) {
  const base = `/${name}`;
  router.get(base, authentifier, asyncHandler(crud.list(Model, includes)));
  router.get(`${base}/:id`, authentifier, id, verifier, asyncHandler(crud.get(Model, includes)));
  router.post(base, authentifier, autoriser('Administrateur'), image ? upload.single('photo') : (_req,_res,next)=>next(), asyncHandler(crud.create(Model)));
  router.put(`${base}/:id`, authentifier, autoriser('Administrateur'), id, verifier, image ? upload.single('photo') : (_req,_res,next)=>next(), asyncHandler(crud.update(Model)));
  router.delete(`${base}/:id`, authentifier, autoriser('Administrateur'), id, verifier, asyncHandler(crud.remove(Model)));
}
module.exports = router;
