const { logAuditEvent } = require('./utils/auditLogger');
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const helmet = require('helmet');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const nodemailer = require('nodemailer');
const validator = require('validator');
const rateLimit = require('express-rate-limit');
require('dotenv').config({ path: '../.env' });

const app = express();

// Enforce HTTPS in production
app.use((req, res, next) => {
  if (process.env.NODE_ENV === 'production' && req.headers['x-forwarded-proto'] !== 'https') {
    return res.redirect('https://' + req.headers.host + req.url);
  }
  next();
});

// Security headers
app.use(helmet());

// Middleware
app.use(cors());
app.use(express.json());

// Rate limiting for auth endpoints (HIPAA/abuse protection)
app.use('/api/auth/', rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 20, // limit each IP to 20 requests per windowMs
  message: 'Too many requests from this IP, please try again later.'
}));

// MongoDB connection
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

// User Schema
const userSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
  },
  password: {
    type: String,
    required: true,
  },
  firstName: {
    type: String,
    required: false,
    default: '',
  },
  lastName: {
    type: String,
    default: '',
  },
  biologicalSex: {
    type: String,
    required: false,
    default: '',
  },
  birthYear: {
    type: String,
    required: false,
    default: '',
  },
  weight: {
    type: String,
    required: false,
    default: '',
  },
  weightUnit: {
    type: String,
    enum: ['kg', 'lbs'],
    required: false,
    default: 'kg',
  },
  height: {
    type: String,
    required: false,
    default: '',
  },
  heightUnit: {
    type: String,
    enum: ['cm', 'ft'],
    required: false,
    default: 'cm',
  },
  medicalConditions: [{
    type: String,
  }],
  medications: [{
    type: String,
  }],
  resetPasswordCode: {
    type: String,
    default: null,
  },
  resetPasswordExpires: {
    type: Date,
    default: null,
  },
}, {
  timestamps: true,
});

const User = mongoose.model('User', userSchema);
const AssessmentHistory = require('./models/AssessmentHistory');

// Middleware to verify JWT token
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ message: 'Access token required' });
  }

  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ message: 'Invalid or expired token' });
    }
    req.user = user;
    next();
  });
};

// Email transporter setup
const transporter = nodemailer.createTransport({
  service: process.env.EMAIL_SERVICE || 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// Routes

// In-memory store for pending verifications
const pendingVerifications = {};

// Import the audit logger
// (already imported above, duplicate removed)

// Sign up with email verification (doesnt create user until its verified 
app.post('/api/auth/signup', async (req, res) => {
  try {
    console.log('Signup endpoint hit', req.body);
    const { email, password } = req.body;
    // Input validation
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }
    if (!validator.isEmail(email)) {
      return res.status(400).json({ message: 'Invalid email format' });
    }
    if (!validator.isStrongPassword(password, { minLength: 8, minLowercase: 1, minUppercase: 1, minNumbers: 1, minSymbols: 1 })) {
      return res.status(400).json({ message: 'Password is not strong enough' });
    }
    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      console.log('Signup error: User already exists');
      return res.status(400).json({ message: 'User already exists with this email' });
    }
    // Generate verification code
    const verificationCode = Math.floor(100000 + Math.random() * 900000).toString();
    const verificationCodeExpires = new Date(Date.now() + 15 * 60 * 1000); // 15 minutes
    // Hash password
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);
    // Store pending verification
    pendingVerifications[email] = {
      email,
      password: hashedPassword,
      verificationCode,
      verificationCodeExpires,
      createdAt: new Date(),
    };
    console.log('Sending verification email to', email, 'with code', verificationCode);
    // Send verification email
    await transporter.sendMail({
      from: 'Aptamer Therapeutic <' + process.env.EMAIL_USER + '>',
      to: email,
      subject: 'Aptamer Therapeutic Email Verification Code',
      text: `Your verification code is: ${verificationCode}\n\nThis code is valid for 15 minutes.`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 480px; margin: 0 auto; border: 1px solid #eee; border-radius: 8px; padding: 24px; background: #fafbfc;">
          <h2 style="color: #2a7be4; text-align: center;">Aptamer Therapeutic</h2>
          <p style="font-size: 16px; color: #222;">Thank you for signing up! Please use the verification code below to verify your email address:</p>
          <div style="text-align: center; margin: 32px 0;">
            <span style="display: inline-block; font-size: 32px; letter-spacing: 8px; font-weight: bold; color: #2a7be4; background: #eaf3fc; padding: 16px 32px; border-radius: 8px;">${verificationCode}</span>
          </div>
          <p style="font-size: 15px; color: #444;">This code is valid for <b>15 minutes</b>. For your security, do not share this code with anyone.</p>
          <p style="font-size: 14px; color: #888;">If you did not sign up, you can safely ignore this email.</p>
          <hr style="margin: 32px 0; border: none; border-top: 1px solid #eee;" />
          <p style="font-size: 13px; color: #bbb; text-align: center;">&copy; ${new Date().getFullYear()} Aptamer Therapeutic</p>
        </div>
      `,
    });
    console.log('Verification email sent to', email);
    // Audit log to MongoDB
    await logAuditEvent({
      action: 'signup_verification_email_sent',
      status: 'success',
      email,
      ip: req.ip,
      userAgent: req.headers['user-agent'],
      details: { method: 'email' }
    });
    res.status(201).json({
      success: true,
      message: 'Verification code sent to email. Please verify to complete signup.'
    });
  } catch (error) {
    console.error('Sign up error:', error);
    res.status(500).json({ message: 'Internal server error', error: error.message });
  }
});

// Resend verification code for signup
app.post('/api/auth/resend-verification-code', async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) {
      return res.status(400).json({ success: false, message: 'Email is required.' });
    }
    const pending = pendingVerifications[email];
    if (!pending) {
      return res.status(400).json({ success: false, message: 'No pending verification for this email.' });
    }
    // Rate limit: only allow resend every 60 seconds per email
    if (pending.lastResend && Date.now() - pending.lastResend < 60 * 1000) {
      return res.status(429).json({ success: false, message: 'Please wait before requesting another code.' });
    }
    // Generate new code and update expiry
    const verificationCode = Math.floor(100000 + Math.random() * 900000).toString();
    const verificationCodeExpires = new Date(Date.now() + 15 * 60 * 1000); // 15 minutes
    pending.verificationCode = verificationCode;
    pending.verificationCodeExpires = verificationCodeExpires;
    pending.lastResend = Date.now();
    // Send email
    await transporter.sendMail({
      from: 'Aptamer Therapeutic <' + process.env.EMAIL_USER + '>',
      to: email,
      subject: 'Aptamer Therapeutic Email Verification Code',
      text: `Your verification code is: ${verificationCode}\n\nThis code is valid for 15 minutes.`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 480px; margin: 0 auto; border: 1px solid #eee; border-radius: 8px; padding: 24px; background: #fafbfc;">
          <h2 style="color: #2a7be4; text-align: center;">Aptamer Therapeutic</h2>
          <p style="font-size: 16px; color: #222;">You requested a new verification code. Please use the code below to verify your email address:</p>
          <div style="text-align: center; margin: 32px 0;">
            <span style="display: inline-block; font-size: 32px; letter-spacing: 8px; font-weight: bold; color: #2a7be4; background: #eaf3fc; padding: 16px 32px; border-radius: 8px;">${verificationCode}</span>
          </div>
          <p style="font-size: 15px; color: #444;">This code is valid for <b>15 minutes</b>. For your security, do not share this code with anyone.</p>
          <p style="font-size: 14px; color: #888;">If you did not sign up, you can safely ignore this email.</p>
          <hr style="margin: 32px 0; border: none; border-top: 1px solid #eee;" />
          <p style="font-size: 13px; color: #bbb; text-align: center;">&copy; ${new Date().getFullYear()} Aptamer Therapeutic</p>
        </div>
      `,
    });
    return res.json({ success: true, message: 'Verification code resent.' });
  } catch (error) {
    console.error('Resend verification code error:', error);
    res.status(500).json({ success: false, message: 'Internal server error.' });
  }
});

// Save assessment history (HIPAA compliant)
app.post('/api/history', authenticateToken, async (req, res) => {
  try {
    const userId = req.user.userId;
    console.log('POST /api/history called. userId:', userId, 'body:', req.body);
    const { date, time, medication, dosage, assessmentData, dosageResult } = req.body;
    if (!date || !time || !medication || !dosage || !assessmentData || !dosageResult) {
      return res.status(400).json({ success: false, message: 'Missing required fields.' });
    }
    const history = new AssessmentHistory({
      user: userId,
      date,
      time,
      medication,
      dosage,
      assessmentData,
      dosageResult
    });
    await history.save();
    console.log('Saved assessment history to DB:', history);
    res.json({ success: true, message: 'Assessment history saved.' });
  } catch (error) {
    if (error.name === 'ValidationError') {
      console.error('Mongoose validation error:', error.errors);
    } else {
      console.error('Save assessment history error:', error);
    }
    res.status(500).json({ success: false, message: 'Internal server error.' });
  }
});

// Get assessment history for the authenticated user
app.get('/api/history', authenticateToken, async (req, res) => {
  try {
    const userId = req.user.userId;
    const history = await AssessmentHistory.find({ user: userId }).sort({ date: -1, time: -1 });
    res.json({ success: true, history });
  } catch (error) {
    console.error('Get assessment history error:', error);
    res.status(500).json({ success: false, message: 'Internal server error.' });
  }
});

// Verify email code for signup (create user after verification)
app.post('/api/auth/verify-signup', async (req, res) => {
  try {
    const { email, code } = req.body;
    const pending = pendingVerifications[email];
    if (!pending) {
      return res.status(400).json({ message: 'No pending verification for this email' });
    }
    if (
      pending.verificationCode !== code ||
      pending.verificationCodeExpires < new Date()
    ) {
      return res.status(400).json({ message: 'Invalid or expired verification code' });
    }
    // Create user with minimal required fields - actual data will be filled during onboarding
    const user = new User({
      email: pending.email,
      password: pending.password,
      firstName: '',
      lastName: '',
      biologicalSex: '',
      birthYear: '',
      weight: '',
      weightUnit: 'kg',
      height: '',
      heightUnit: 'cm',
      medicalConditions: [],
      medications: [],
      isVerified: true,
    });
    await user.save();
    await logAuditEvent({
      action: 'signup_email_verified',
      status: 'success',
      userId: user._id,
      email: user.email,
      ip: req.ip,
      userAgent: req.headers['user-agent'],
      details: { method: 'email' }
    });
    delete pendingVerifications[email];
    res.json({ success: true, message: 'Email verified. Signup complete.' });
  } catch (error) {
    console.error('Verify signup error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Login
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find user by email
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: 'Invalid email or password' });
    }

    // Check password
    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      return res.status(400).json({ message: 'Invalid email or password' });
    }

    // Generate JWT token
    const token = jwt.sign(
      { userId: user._id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    // Return user data (without password)
    const userData = user.toObject();
    delete userData.password;

    res.json({
      success: true,
      message: 'Login successful',
      token,
      user: userData,
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Verify token
app.get('/api/auth/verify', authenticateToken, async (req, res) => {
  try {
    const user = await User.findById(req.user.userId).select('-password');
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json({
      success: true,
      user,
    });
  } catch (error) {
    console.error('Token verification error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Get user profile
app.get('/api/user/profile', authenticateToken, async (req, res) => {
  try {
    const user = await User.findById(req.user.userId).select('-password');
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json({
      success: true,
      user,
    });
  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Update user profile
app.put('/api/user/profile', authenticateToken, async (req, res) => {
  try {
    const userId = req.user.userId;
    const updates = req.body;

    // Remove password from updates if present
    delete updates.password;
    delete updates.email; // Don't allow email updates for now

    const user = await User.findByIdAndUpdate(
      userId,
      updates,
      { new: true, runValidators: true }
    ).select('-password');

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json({
      success: true,
      message: 'Profile updated successfully',
      user,
    });
  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Delete user account
app.delete('/api/user/profile', authenticateToken, async (req, res) => {
  try {
    const userId = req.user.userId;
    const user = await User.findByIdAndDelete(userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.json({ success: true, message: 'Account deleted successfully' });
  } catch (error) {
    console.error('Delete account error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Request password reset
app.post('/api/auth/request-password-reset', async (req, res) => {
  try {
    const { email } = req.body;
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: 'No user found with that email' });
    }
    // Generate 6-digit code
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    const expires = new Date(Date.now() + 15 * 60 * 1000); // 15 minutes
    user.resetPasswordCode = code;
    user.resetPasswordExpires = expires;
    await user.save();
    // Send email
    await transporter.sendMail({
      from: 'Aptamer Therapeutic <' + process.env.EMAIL_USER + '>',
      to: user.email,
      subject: 'Aptamer Therapeutic Password Reset Code',
      text: `Your password reset code is: ${code}\n\nThis code is valid for 5 minutes. If you did not request a password reset, please ignore this email.`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 480px; margin: 0 auto; border: 1px solid #eee; border-radius: 8px; padding: 24px; background: #fafbfc;">
          <h2 style="color: #2a7be4; text-align: center;">Aptamer Therapeutic</h2>
          <p style="font-size: 16px; color: #222;">We received a request to reset your password. Please use the verification code below to reset your password:</p>
          <div style="text-align: center; margin: 32px 0;">
            <span style="display: inline-block; font-size: 32px; letter-spacing: 8px; font-weight: bold; color: #2a7be4; background: #eaf3fc; padding: 16px 32px; border-radius: 8px;">${code}</span>
          </div>
          <p style="font-size: 15px; color: #444;">This code is valid for <b>5 minutes</b>. For your security, do not share this code with anyone.</p>
          <p style="font-size: 14px; color: #888;">If you did not request a password reset, you can safely ignore this email. Your password will remain unchanged.</p>
          <hr style="margin: 32px 0; border: none; border-top: 1px solid #eee;" />
          <p style="font-size: 13px; color: #bbb; text-align: center;">&copy; ${new Date().getFullYear()} Aptamer Therapeutic</p>
        </div>
      `,
    });
    res.json({ success: true, message: 'Password reset code sent to email' });
  } catch (error) {
    console.error('Request password reset error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Reset password
app.post('/api/auth/reset-password', async (req, res) => {
  try {
    const { email, code, newPassword } = req.body;
    const user = await User.findOne({ email });
    if (!user || !user.resetPasswordCode || !user.resetPasswordExpires) {
      return res.status(400).json({ message: 'Invalid or expired code' });
    }
    if (
      user.resetPasswordCode !== code ||
      user.resetPasswordExpires < new Date()
    ) {
      return res.status(400).json({ message: 'Invalid or expired code' });
    }
    // Hash new password
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(newPassword, saltRounds);
    user.password = hashedPassword;
    user.resetPasswordCode = null;
    user.resetPasswordExpires = null;
    await user.save();
    res.json({ success: true, message: 'Password reset successful' });
  } catch (error) {
    console.error('Reset password error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Aptamer API is running' });
});

// Root route for friendly message
app.get('/', (req, res) => {
  res.send('Aptamer Therapeutic API is running.');
});

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

// Handle MongoDB connection events
mongoose.connection.on('connected', () => {
  console.log('Connected to MongoDB');
});

// Gemini AI Dosage Calculation Endpoint
app.post('/api/calculate-dosage', async (req, res) => {
  try {
    const { assessmentData, userProfile } = req.body;
    
    // Initialize Gemini AI (using fetch to avoid adding dependencies)
    const primaryApiKey = process.env.GEMINI_API_KEY;
    const fallbackApiKey = process.env.GEMINI_FALLBACK_API_KEY;
    
    if (!primaryApiKey && !fallbackApiKey) {
      return res.status(500).json({ error: 'Gemini API keys not configured' });
    }

    console.log('Starting dosage calculation for user:', userProfile.email || 'unknown');

    // Construct the prompt for Gemini
    const prompt = `You are an expert medical AI specializing in evidence-based medication dosage recommendations. Your primary responsibility is to verify medication authenticity and provide precise, safe dosage recommendations.

CRITICAL INSTRUCTIONS:
1. Respond with ONLY a valid JSON object - no additional text or explanations
2. FIRST: Verify if "${assessmentData.selectedMedication}" is a real, legitimate, FDA-approved medication or recognized pharmaceutical compound
3. If the medication is fake, misspelled beyond recognition, or completely fictional, immediately set isValidMedication to false and recommendedDose to "Invalid Medication"
4. For real medications, provide specific dosage recommendations rather than broad ranges when medically appropriate
5. Always prioritize patient safety and provide conservative recommendations
6. Base all recommendations on current medical literature and prescribing guidelines

MEDICATION VERIFICATION:
- Check if "${assessmentData.selectedMedication}" exists in pharmaceutical databases
- Consider common brand names, generic names, and slight misspellings
- If completely unrecognizable or clearly fictional (like "SuperMegaPill"), mark as invalid
- Accept variations like "Tylenol" for acetaminophen, "Advil" for ibuprofen, etc.

PATIENT PROFILE:
- Name: ${userProfile.firstName} ${userProfile.lastName}
- Age: ${new Date().getFullYear() - parseInt(userProfile.birthYear)} years old
- Sex: ${userProfile.biologicalSex}
- Weight: ${userProfile.weight} ${userProfile.weightUnit}
- Height: ${userProfile.height} ${userProfile.heightUnit}
- Medical Conditions: ${userProfile.medicalConditions?.join(', ') || 'None reported'}
- Current Medications: ${userProfile.medications?.join(', ') || 'None reported'}

TODAY'S ASSESSMENT:
- Requested Medication: ${assessmentData.selectedMedication}
- Has Valid Prescription: ${assessmentData.hasValidPrescription === 'otc' ? 'Over-the-counter medication (no prescription required)' : assessmentData.hasValidPrescription || 'Not specified'}
- Prescribed Dosage: ${assessmentData.prescribedDosage || 'Not specified'}
- Previously Taken This/Similar Medication: ${assessmentData.previouslyTakenMedication || 'Not specified'}
- Previous Medication Name: ${assessmentData.previousMedicationName || 'Not specified'}
- Side Effects Experienced: ${assessmentData.sideEffectsExperienced || 'Not specified'}
- Side Effects Details: ${assessmentData.sideEffectsDetails || 'Not specified'}
- Mood: ${assessmentData.mood}
- Recent Medication Use (24hrs): ${assessmentData.recentMedication}
- Specific Recent Medications: ${assessmentData.specificMedications?.join(', ') || 'None'}
- Last Meal: ${assessmentData.lastEating}
- Activity Level: ${assessmentData.activityLevel}
- Sleep Quality: ${assessmentData.sleepQuality}
- Current Symptoms: ${assessmentData.symptoms?.join(', ') || 'None'}
- Additional Information: ${assessmentData.additionalInformation || 'None provided'}

Required JSON Response Format:
{
  "isValidMedication": true/false,
  "recommendedDose": "ONLY the final dose amount (e.g., '400 mg' or '10 mg')",
  "lowRange": "X" (always provide a number),
  "highRange": "Y" (always provide a number), 
  "frequency": "How often to take (e.g., 'every 4-6 hours', 'once daily', 'twice daily')",
  "maxDaily": "Maximum daily dose (e.g., '1200 mg in 24 hours', '80 mg daily')",
  "instructions": "Clear, concise dosing instructions (e.g., 'Take with food. Do not exceed 1200mg in 24 hours. Space doses at least 4 hours apart.')",
  "reasoning": "Detailed explanation including medication verification result, dosage calculation, patient factors, contraindications, and safety considerations",
  "calculations": "DETAILED step-by-step mathematical work showing ALL calculations. Format as: 'Step 1: Patient weight = X kg (converted from Y lbs if needed)\nStep 2: Standard adult dose range = A-B mg\nStep 3: Weight-based calculation = (X kg ÷ 70 kg) × standard dose\nStep 4: Weight adjustment factor = X ÷ 70 = Y.YY\nStep 5: Adjusted dose = standard dose × Y.YY = Z mg\nStep 6: Safety check: Z mg is within safe range of A-B mg\nStep 7: Final recommended dose = Z mg (rounded to nearest practical unit)'",
  "considerations": ["Patient-specific factor 1", "Drug interaction consideration", "Safety consideration"],
  "sources": ["Current prescribing guidelines", "Medical literature reference", "Pharmacology database"],
  "date": "${new Date().toISOString().split('T')[0]}",
  "duration": "Recommended treatment duration if applicable (e.g., 'as needed', '7-10 days', 'ongoing')",
  "warnings": ["Important safety warning 1", "Contraindication if applicable"]
}

DOSAGE RECOMMENDATION APPROACH:
- For valid prescription medications WITH prescription: Provide specific dosage based on medical guidelines and patient factors
- For valid OTC medications: Provide standard safe dosages with patient-specific adjustments
- For invalid medications: Set isValidMedication to false, recommendedDose to "Invalid Medication"

CRITICAL FORMATTING REQUIREMENTS:
- recommendedDose: MUST contain ONLY the dose amount (e.g., "400 mg", "10 mg", "0.5 ml") - NO frequency, NO additional text
- lowRange & highRange: MUST always contain numeric values (e.g., "200", "600") - NEVER "N/A"
- frequency: Separate field for timing (e.g., "every 4-6 hours", "once daily")
- maxDaily: Always specify maximum daily limit (e.g., "1200 mg in 24 hours")
- instructions: Comprehensive dosing guidance including timing, food requirements, limits
- calculations: MUST show detailed step-by-step mathematical work including:
  * Weight conversions (lbs to kg if needed)
  * Standard dose ranges for the medication
  * Weight-based calculations using standard 70kg adult reference
  * Age adjustments if applicable
  * Medical condition adjustments
  * Safety limit applications
  * Final dose rounding/practical considerations
- Always calculate based on patient weight, age, medical conditions, and indication
- Consider drug interactions with existing medications

CALCULATION REQUIREMENTS:
For weight-based medications: Show weight conversion, reference weight calculation (patient weight ÷ 70kg), dose adjustment factor, and final calculation
For age-adjusted medications: Show age category, any dose modifications for age group
For condition-specific dosing: Show how medical conditions affect dosage
For safety limits: Show when and why maximum limits are applied
Always show your mathematical work in numbered steps with actual numbers

EXAMPLES OF CORRECT FORMATTING:
Valid OTC medication: {
  "isValidMedication": true, 
  "recommendedDose": "400 mg", 
  "lowRange": "200", 
  "highRange": "600",
  "frequency": "every 4-6 hours as needed",
  "maxDaily": "1200 mg in 24 hours",
  "instructions": "Take with food or milk to reduce stomach irritation. Space doses at least 4 hours apart. Do not exceed 1200mg in 24 hours.",
  "calculations": "Step 1: Patient weight = 97.5 kg (converted from 215 lbs)\nStep 2: Standard adult ibuprofen dose = 200-400 mg every 4-6 hours\nStep 3: Weight-based calculation = (97.5 kg ÷ 70 kg) × 400 mg standard dose\nStep 4: Weight adjustment factor = 97.5 ÷ 70 = 1.39\nStep 5: Adjusted dose = 400 mg × 1.39 = 556 mg\nStep 6: Safety check: 556 mg exceeds standard max of 400 mg per dose\nStep 7: Applied safety limit: Maximum single dose = 400 mg\nStep 8: Final recommended dose = 400 mg (within safe range for adult use)"
}

Valid prescription medication: {
  "isValidMedication": true, 
  "recommendedDose": "10 mg", 
  "lowRange": "5", 
  "highRange": "20",
  "frequency": "once daily",
  "maxDaily": "20 mg daily",
  "instructions": "Take at the same time each day, preferably in the morning. Can be taken with or without food.",
  "calculations": "Step 1: Patient age = 35 years (within adult range)\nStep 2: Patient weight = 97.5 kg (converted from 215 lbs)\nStep 3: Standard starting dose for adults = 10 mg daily\nStep 4: No weight adjustment needed for this medication\nStep 5: Age factor: Adult dose appropriate (no geriatric considerations)\nStep 6: Medical conditions check: No contraindications noted\nStep 7: Final recommended dose = 10 mg once daily"
}

Invalid medication: {
  "isValidMedication": false, 
  "recommendedDose": "Invalid Medication", 
  "lowRange": "0", 
  "highRange": "0",
  "reasoning": "SuperFakeMedX is not a recognized pharmaceutical medication. Please verify the medication name with your healthcare provider."
}

Respond with ONLY the JSON object:`;

    // Function to make Gemini API call
    const makeGeminiCall = async (apiKey, modelName = 'gemini-1.5-flash-latest') => {
      console.log(`Making API call to model: ${modelName}`);
      
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${apiKey}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [{
            parts: [{
              text: prompt
            }]
          }],
          generationConfig: {
            temperature: 0.1,
            topK: 1,
            topP: 1,
            maxOutputTokens: 2048,
          },
          safetySettings: [
            {
              category: "HARM_CATEGORY_HARASSMENT",
              threshold: "BLOCK_MEDIUM_AND_ABOVE"
            },
            {
              category: "HARM_CATEGORY_HATE_SPEECH", 
              threshold: "BLOCK_MEDIUM_AND_ABOVE"
            },
            {
              category: "HARM_CATEGORY_SEXUALLY_EXPLICIT",
              threshold: "BLOCK_MEDIUM_AND_ABOVE"
            },
            {
              category: "HARM_CATEGORY_DANGEROUS_CONTENT",
              threshold: "BLOCK_MEDIUM_AND_ABOVE"
            }
          ]
        }),
        signal: AbortSignal.timeout(30000) // 30 second timeout
      });
      
      console.log(`API response status: ${response.status}`);
      return response;
    };

    // Call Gemini API with fallback logic
    let geminiResponse;
    let usingFallback = false;
    
    try {
      console.log('Attempting primary Gemini API call...');
      geminiResponse = await makeGeminiCall(primaryApiKey);
      
      // Check if response is not ok or if it's a 503 overloaded error
      if (!geminiResponse.ok) {
        const errorText = await geminiResponse.text();
        console.error('Primary Gemini API error:', errorText);
        throw new Error(`Primary API failed with status ${geminiResponse.status}: ${errorText}`);
      }
      
      // Also check the actual response for error content
      const responseClone = geminiResponse.clone();
      const testData = await responseClone.json();
      if (testData.error) {
        console.error('Primary API returned error in response:', testData.error);
        throw new Error(`Primary API error: ${testData.error.message || 'Unknown error'}`);
      }
      
    } catch (primaryError) {
      console.warn('Primary Gemini API call failed:', primaryError.message);
      
      if (fallbackApiKey) {
        try {
          console.log('Attempting fallback Gemini API call with Flash 2.0...');
          geminiResponse = await makeGeminiCall(fallbackApiKey, 'gemini-2.0-flash-exp');
          usingFallback = true;
          
          if (!geminiResponse.ok) {
            const fallbackErrorText = await geminiResponse.text();
            console.error('Fallback Gemini API error:', fallbackErrorText);
            throw new Error(`Fallback API failed with status ${geminiResponse.status}: ${fallbackErrorText}`);
          }
          
          // Check fallback response for errors too
          const fallbackResponseClone = geminiResponse.clone();
          const fallbackTestData = await fallbackResponseClone.json();
          if (fallbackTestData.error) {
            console.error('Fallback API returned error in response:', fallbackTestData.error);
            throw new Error(`Fallback API error: ${fallbackTestData.error.message || 'Unknown error'}`);
          }
          
        } catch (fallbackError) {
          console.error('Both primary and fallback API calls failed');
          console.error('Primary error:', primaryError.message);
          console.error('Fallback error:', fallbackError.message);
          return res.status(500).json({ 
            error: 'Failed to get AI recommendation from both primary and fallback APIs',
            details: `Primary: ${primaryError.message}, Fallback: ${fallbackError.message}`
          });
        }
      } else {
        console.error('Primary API failed and no fallback configured');
        return res.status(500).json({ 
          error: 'Failed to get AI recommendation',
          details: primaryError.message
        });
      }
    }

    console.log(`Successfully using ${usingFallback ? 'fallback' : 'primary'} API for dosage calculation`);

    const geminiData = await geminiResponse.json();
    const aiResponse = geminiData.candidates[0]?.content?.parts[0]?.text;
    
    if (!aiResponse) {
      return res.status(500).json({ error: 'No response from AI' });
    }

    // Parse the JSON response from Gemini
    let dosageResult;
    try {
      // Clean the response to extract JSON
      let cleanResponse = aiResponse.trim();
      
      // Remove any markdown formatting
      if (cleanResponse.startsWith('```json')) {
        cleanResponse = cleanResponse.replace(/```json\s*/, '').replace(/```\s*$/, '');
      } else if (cleanResponse.startsWith('```')) {
        cleanResponse = cleanResponse.replace(/```\s*/, '').replace(/```\s*$/, '');
      }
      
      // Extract JSON object
      const jsonMatch = cleanResponse.match(/\{[\s\S]*\}/);
      const jsonString = jsonMatch ? jsonMatch[0] : cleanResponse;
      
      dosageResult = JSON.parse(jsonString);
      
      // Clean up any underscores in the parsed result
      if (dosageResult.reasoning) {
        dosageResult.reasoning = dosageResult.reasoning.replace(/_/g, ' ');
      }
      if (dosageResult.considerations && Array.isArray(dosageResult.considerations)) {
        dosageResult.considerations = dosageResult.considerations.map(item => 
          typeof item === 'string' ? item.replace(/_/g, ' ') : item
        );
      }
      if (dosageResult.sources && Array.isArray(dosageResult.sources)) {
        dosageResult.sources = dosageResult.sources.map(item => 
          typeof item === 'string' ? item.replace(/_/g, ' ') : item
        );
      }
      
    } catch (parseError) {
      console.error('Failed to parse AI response:', parseError);
      console.error('Raw AI response:', aiResponse);
      
      // Professional fallback response
      dosageResult = {
        recommendedDose: "Consult Healthcare Provider",
        lowRange: "N/A",
        highRange: "N/A",
        reasoning: "Unable to process dosage calculation due to parsing error. Professional medical consultation is recommended for accurate dosing guidance tailored to your specific medical profile and current health status.",
        considerations: [
          "Individual medical assessment required",
          "Multiple patient factors need professional evaluation", 
          "Safety verification needed"
        ],
        sources: ["Consult your healthcare provider", "FDA medication guidelines", "Clinical pharmacology references"],
        date: new Date().toISOString().split('T')[0]
      };
    }

    console.log(`Dosage calculation completed for: ${userProfile.email || 'unknown user'} using ${usingFallback ? 'fallback' : 'primary'} API`);
    res.json(dosageResult);

  } catch (error) {
    console.error('Dosage calculation error:', error);
    res.status(500).json({ error: 'Internal server error during dosage calculation' });
  }
});

mongoose.connection.on('error', (err) => {
  console.error('MongoDB connection error:', err);
});

mongoose.connection.on('disconnected', () => {
  console.log('Disconnected from MongoDB');
});
