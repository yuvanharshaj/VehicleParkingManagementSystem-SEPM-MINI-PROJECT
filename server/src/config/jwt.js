const crypto = require('crypto');

// Return configured JWT signing secret or generate a runtime-only secret for non-production environments
const getJwtSecret = () => {
  if (process.env.JWT_SECRET) {
    return process.env.JWT_SECRET;
  }
  if (process.env.NODE_ENV === 'production') {
    throw new Error('JWT_SECRET environment variable must be set in production');
  }
  if (!global.__vpmsEphemeralJwtSecret) {
    global.__vpmsEphemeralJwtSecret = crypto.randomBytes(48).toString('hex');
  }
  return global.__vpmsEphemeralJwtSecret;
};

module.exports = { getJwtSecret };
