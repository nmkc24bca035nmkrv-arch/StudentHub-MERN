import mongoose from 'mongoose';

const studentSchema = new mongoose.Schema({
  name: { type: String, required: [true, 'Student name is required'], trim: true, minlength: 2, maxlength: 80 },
  registerNumber: { type: String, required: [true, 'Register number is required'], unique: true, trim: true, uppercase: true, maxlength: 30 },
  email: { type: String, required: [true, 'Email is required'], unique: true, lowercase: true, trim: true, match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Enter a valid email address'] },
  phone: { type: String, trim: true, default: '', match: [/^$|^[0-9+()\-\s]{7,20}$/, 'Enter a valid phone number'] },
  department: { type: String, required: [true, 'Department is required'], enum: ['BCA', 'BBA', 'B.Com', 'BA', 'B.Sc', 'Other'] },
  year: { type: Number, required: true, min: 1, max: 6 },
  status: { type: String, enum: ['Active', 'Inactive'], default: 'Active' }
}, { timestamps: true });

export default mongoose.model('Student', studentSchema);
