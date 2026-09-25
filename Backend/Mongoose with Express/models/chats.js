const mongoose = require('mongoose');
const { kMaxLength } = require('node:buffer');
const { type } = require('node:os');

const chatSchema = new mongoose.Schema({
  from: {
    type: String,
    required: true,
  },
  to: {
    type: String,
    required: true,
  },
  message: {
    type: String,
    // required: true,
    kMaxLength: 50,
  },
  date: {
    type: Date,
    required: true,
  },
  updateDate: {
    type: Date,
  },
});

const chat = mongoose.model('chat', chatSchema);

module.exports = chat;
