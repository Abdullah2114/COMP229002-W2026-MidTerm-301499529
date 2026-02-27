var express = require('express');
var router = express.Router();

var booksController = require('../controllers/books');

router.get('/', booksController.getAll);
router.post('/', booksController.create);
router.get('/:id', booksController.getBook);
router.put('/:id', booksController.update);
router.delete('/:id', booksController.remove);

module.exports = router;