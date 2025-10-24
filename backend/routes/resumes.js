const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Resume = require('../models/Resume');

// GET /api/resumes
router.get('/', auth, async (req, res) => {
  const resumes = await Resume.find({ userId: req.user.id }).sort({ updatedAt: -1 });
  res.json(resumes);
});

// POST /api/resumes
router.post('/', auth, async (req, res) => {
  try {
    const resume = new Resume({ userId: req.user.id, ...req.body });
    await resume.save();
    res.json(resume);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
});

// GET /api/resumes/:id
router.get('/:id', auth, async (req, res) => {
  const resume = await Resume.findById(req.params.id);
  if (!resume) return res.status(404).json({ message: 'Not found' });
  if (resume.userId.toString() !== req.user.id) return res.status(403).json({ message: 'Forbidden' });
  res.json(resume);
});

// PUT /api/resumes/:id
router.put('/:id', auth, async (req, res) => {
  const resume = await Resume.findById(req.params.id);
  if (!resume) return res.status(404).json({ message: 'Not found' });
  if (resume.userId.toString() !== req.user.id) return res.status(403).json({ message: 'Forbidden' });
  Object.assign(resume, req.body, { updatedAt: Date.now() });
  await resume.save();
  res.json(resume);
});

// DELETE /api/resumes/:id
router.delete('/:id', auth, async (req, res) => {
  const resume = await Resume.findById(req.params.id);
  if (!resume) return res.status(404).json({ message: 'Not found' });
  if (resume.userId.toString() !== req.user.id) return res.status(403).json({ message: 'Forbidden' });
  await resume.deleteOne();
  res.json({ message: 'Deleted' });
});

module.exports = router;