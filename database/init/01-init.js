// MongoDB initialization script for Aptamer Therapeutic Platform

// Create the database
db = db.getSiblingDB("aptamer_therapeutic");

// Create collections with validation
db.createCollection("users", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      title: "User Object Validation",
      required: ["email", "password", "firstName", "lastName", "role"],
      properties: {
        email: {
          bsonType: "string",
          pattern: "^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+.[a-zA-Z]{2,}$",
          description: "must be a valid email address",
        },
        password: {
          bsonType: "string",
          minLength: 6,
          description: "must be a string and at least 6 characters long",
        },
        firstName: {
          bsonType: "string",
          minLength: 1,
          description: "must be a string and is required",
        },
        lastName: {
          bsonType: "string",
          minLength: 1,
          description: "must be a string and is required",
        },
        role: {
          bsonType: "string",
          enum: ["doctor", "nurse", "researcher", "admin"],
          description: "must be one of the enum values",
        },
      },
    },
  },
});

db.createCollection("patients", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      title: "Patient Object Validation",
      required: ["patientId", "demographics", "assignedPhysician"],
      properties: {
        patientId: {
          bsonType: "string",
          minLength: 1,
          description: "must be a string and is required",
        },
        "demographics.age": {
          bsonType: "int",
          minimum: 0,
          maximum: 150,
          description: "must be an integer between 0 and 150",
        },
        "demographics.weight": {
          bsonType: "number",
          minimum: 0,
          description: "must be a positive number",
        },
        "demographics.height": {
          bsonType: "number",
          minimum: 0,
          description: "must be a positive number",
        },
      },
    },
  },
});

db.createCollection("treatments");

// Create indexes for better performance
db.users.createIndex({ email: 1 }, { unique: true });
db.patients.createIndex({ patientId: 1 }, { unique: true });
db.patients.createIndex({ assignedPhysician: 1 });
db.patients.createIndex({
  "demographics.lastName": 1,
  "demographics.firstName": 1,
});
db.treatments.createIndex({ patientId: 1 });
db.treatments.createIndex({ treatmentId: 1 }, { unique: true });
db.treatments.createIndex({ "actualTreatment.prescribedBy": 1 });

// Insert sample admin user (password will be hashed by the application)
db.users.insertOne({
  email: "admin@aptamer-therapeutics.com",
  password: "$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/lewKH85JRdZUJZhYm", // 'admin123'
  firstName: "Admin",
  lastName: "User",
  role: "admin",
  specialization: "System Administration",
  institution: "Aptamer Therapeutics",
  isActive: true,
  preferences: {
    notifications: true,
    theme: "light",
  },
  createdAt: new Date(),
  updatedAt: new Date(),
});

// Insert sample doctor user
db.users.insertOne({
  email: "doctor@aptamer-therapeutics.com",
  password: "$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/lewKH85JRdZUJZhYm", // 'doctor123'
  firstName: "Dr. Jane",
  lastName: "Smith",
  role: "doctor",
  specialization: "Personalized Medicine",
  licenseNumber: "MD123456",
  institution: "Aptamer Medical Center",
  isActive: true,
  preferences: {
    notifications: true,
    theme: "light",
  },
  createdAt: new Date(),
  updatedAt: new Date(),
});

print("Database initialization completed successfully");
print("Collections created: users, patients, treatments");
print("Indexes created for optimal query performance");
print("Sample users inserted:");
print("  - admin@aptamer-therapeutics.com (password: admin123)");
print("  - doctor@aptamer-therapeutics.com (password: doctor123)");
