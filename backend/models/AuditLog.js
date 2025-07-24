const mongoose = require('mongoose');

const AuditLogSchema = new mongoose.Schema({
  timestamp: { type: Date, default: Date.now, index: true },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', index: true },
  email: { type: String, index: true },
  action: { type: String, required: true, index: true },
  status: { type: String, enum: ['success', 'failure'], required: true },
  ip: { type: String },
  userAgent: { type: String },
  details: { type: Object }, // Only non-sensitive metadata!
}, {
  strict: true,
  versionKey: false,
  collection: 'audit_logs'
});

module.exports = mongoose.model('AuditLog', AuditLogSchema);
