const AuditLog = require('../models/AuditLog');

/**
 * Logs an audit event to MongoDB.
 * @param {Object} params
 * @param {String} params.action - Action performed (e.g., 'signup_verification_email_sent')
 * @param {String} params.status - 'success' or 'failure'
 * @param {String} [params.userId] - User's ObjectId
 * @param {String} [params.email] - User's email
 * @param {String} [params.ip] - Request IP address
 * @param {String} [params.userAgent] - User agent string
 * @param {Object} [params.details] - Additional non-sensitive metadata
 */
async function logAuditEvent({ action, status, userId, email, ip, userAgent, details }) {
  try {
    await AuditLog.create({
      action,
      status,
      userId,
      email,
      ip,
      userAgent,
      details
    });
  } catch (err) {
    // Optionally log to a file if DB is down, but do not throw to avoid breaking main flow
    console.error('[AUDIT][ERROR] Failed to log audit event:', err);
  }
}

module.exports = { logAuditEvent };
