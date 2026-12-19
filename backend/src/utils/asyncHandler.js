// async კონტროლერებში მომხდარ შეცდომას გადასცემს error middleware-ს
module.exports = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);
