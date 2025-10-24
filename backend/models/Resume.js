const mongoose = require('mongoose');

const ResumeSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, default: 'My Resume' },
  template: { type: String, default: 'simple' },
  sections: {
    personal: {
      fullName: String,
      email: String,
      phone: String,
      summary: String,
      location: String
    },
    education: [{ institute: String, degree: String, start: String, end: String, details: String }],
    experience: [{ company: String, role: String, start: String, end: String, details: String }],
    projects: [{ name: String, description: String, link: String }],
    skills: [String]
  },
  settings: { color: { type: String, default: '#111' }, fontSize: { type: String, default: '14px' } },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Resume', ResumeSchema);