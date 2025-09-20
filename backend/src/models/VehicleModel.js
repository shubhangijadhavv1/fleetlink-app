const { Schema, model } = require('mongoose');

const VehicleSchema = new Schema({
  name: { type: String, required: true },
  capacityKg: { type: Number, required: true },
  tyres: { type: Number, required: true },
}, {
  timestamps: true,
  toJSON: {
    transform(doc, ret) {
      ret.id = ret._id;
      delete ret._id;
      delete ret.__v;
    }
  }
});

const VehicleModel = model('Vehicle', VehicleSchema);

module.exports = VehicleModel;
