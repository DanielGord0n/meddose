const mongoose = require('mongoose');

const assessmentHistorySchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  date: { type: String, required: true },
  time: { type: String, required: true },
  medication: { type: String, required: true },
  dosage: { type: String, required: true },
  assessmentData: { type: Object, required: true },
  dosageResult: { type: Object, required: true },
}, {
  timestamps: true
});

module.exports = mongoose.model('AssessmentHistory', assessmentHistorySchema);
