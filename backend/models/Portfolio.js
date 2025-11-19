const mongoose = require('mongoose');

const portfolioSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  title: {
    type: String,
    required: [true, 'Portfolio title is required'],
    trim: true,
    maxlength: [100, 'Title cannot exceed 100 characters']
  },
  description: {
    type: String,
    maxlength: [500, 'Description cannot exceed 500 characters']
  },
  theme: {
    type: String,
    enum: ['modern', 'classic', 'minimal', 'creative'],
    default: 'modern'
  },
  isPublic: {
    type: Boolean,
    default: true
  },
  slug: {
    type: String,
    unique: true,
    required: true
  },
  sections: {
    about: {
      enabled: { type: Boolean, default: true },
      content: String
    },
    skills: {
      enabled: { type: Boolean, default: true },
      items: [String]
    },
    experience: {
      enabled: { type: Boolean, default: true },
      items: [{
        title: String,
        company: String,
        duration: String,
        description: String
      }]
    },
    education: {
      enabled: { type: Boolean, default: true },
      items: [{
        degree: String,
        institution: String,
        year: String
      }]
    },
    contact: {
      enabled: { type: Boolean, default: true },
      email: String,
      phone: String
    }
  },
  customCSS: String,
  views: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

// Generate slug before saving
portfolioSchema.pre('save', function(next) {
  if (!this.slug) {
    this.slug = this.title.toLowerCase().replace(/[^a-z0-9]/g, '-').replace(/-+/g, '-');
  }
  next();
});

module.exports = mongoose.model('Portfolio', portfolioSchema);