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
    const geminiApiKey = process.env.GEMINI_API_KEY;
    if (!geminiApiKey) {
      return res.status(500).json({ error: 'Gemini API key not configured' });
    }

    // Construct the prompt for Gemini
    const prompt = `You are a professional medical AI assistant specializing in evidence-based medication dosage recommendations. You must respond with ONLY a valid JSON object - no additional text, explanations, or formatting.

CRITICAL INSTRUCTIONS:
1. Respond with ONLY a JSON object
2. Never use underscores in any field values - use spaces instead
3. If unable to provide a recommendation, set recommendedDose to "Consult Healthcare Provider" and ranges to "N/A"
4. Be professional, accurate, and conservative in recommendations
5. Base calculations on established medical guidelines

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
  "recommendedDose": "X - Y mg" OR "Consult Healthcare Provider",
  "lowRange": "X" OR "N/A",
  "highRange": "Y" OR "N/A", 
  "reasoning": "Professional explanation of dosage calculation considering patient factors, contraindications, and safety",
  "calculations": "Show detailed mathematical work: Step 1: [calculation], Step 2: [calculation], Final: [result]",
  "considerations": ["Key factor 1", "Key factor 2", "Key factor 3"],
  "sources": ["Medical guideline 1", "Clinical reference 2", "Pharmacology source 3"],
  "date": "${new Date().toISOString().split('T')[0]}"
}

DOSAGE CALCULATION GUIDELINES:
- For OTC medications (hasValidPrescription = 'otc'): Provide standard safe dosages based on medical guidelines
- For Acetaminophen: Adults 325-1000mg every 4-6 hours, max 4000mg/24hr, adjust for weight <50kg
- For Ibuprofen: Adults 200-800mg every 6-8 hours, max 3200mg/24hr, avoid if kidney/heart issues
- For Semaglutide with valid prescription: Provide evidence-based dosing recommendations considering patient factors
- For other prescription medications WITH valid prescription: Provide dosage recommendations based on medical guidelines
- For prescription medications WITHOUT valid prescription: Recommend healthcare consultation
- Always show detailed mathematical calculations in the "calculations" field
- Consider drug interactions, medical conditions, age, weight, and previous responses
- Be evidence-based but practical - this is a medical dosing application
- Only recommend healthcare consultation if there are genuine safety concerns or missing critical information

SEMAGLUTIDE SPECIFIC GUIDELINES:
- Standard starting dose: 0.25mg weekly for 4 weeks, then 0.5mg weekly
- Maintenance range: 0.5mg to 2.4mg weekly depending on indication and tolerance
- For diabetes: Usually 0.5-1mg weekly maintenance
- For weight management: Can go up to 2.4mg weekly
- Consider patient's prescribed dose, previous experience, and current symptoms
- Provide specific recommendations within established ranges

Respond with ONLY the JSON object:`;

    // Call Gemini API
    const geminiResponse = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${geminiApiKey}`, {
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
      })
    });

    if (!geminiResponse.ok) {
      console.error('Gemini API error:', await geminiResponse.text());
      return res.status(500).json({ error: 'Failed to get AI recommendation' });
    }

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

    console.log('Dosage calculation completed for:', userProfile.email || 'unknown user');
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
