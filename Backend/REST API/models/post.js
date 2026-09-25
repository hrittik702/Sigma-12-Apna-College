const mongoose = require('mongoose');

const postSchema = new mongoose.Schema({
  user: {
    type: String,
    required: true,
  },
  postMsg: {
    type: String,
    required: true,
  },
  createTime: {
    type: Date,
    required: true,
  },
  updateTime: {
    type: Date,
  },
});

const post = mongoose.model('post', postSchema);

module.exports = post;
