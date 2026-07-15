const mongoose = require('mongoose');

const SubscribeSchema = new mongoose.Schema({
  email: { type: String, required: true, trim: true, lowercase: true, unique: true },
  subscribeFlag: { type: Boolean, default: true },
  unsubscribeFlag: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Subscribe', SubscribeSchema);
