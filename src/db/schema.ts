import { pgTable, uuid, varchar, text, timestamp, boolean, integer, decimal, date, time, jsonb, pgEnum } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';

// ===================== ENUMS =====================
export const userRoleEnum = pgEnum('user_role', ['admin', 'doctor', 'nurse', 'receptionist', 'patient', 'lab_technician']);
export const appointmentStatusEnum = pgEnum('appointment_status', ['pending', 'confirmed', 'completed', 'cancelled', 'no_show']);
export const paymentStatusEnum = pgEnum('payment_status', ['pending', 'paid', 'refunded', 'failed']);
export const genderEnum = pgEnum('gender', ['male', 'female']);
export const ivfStageEnum = pgEnum('ivf_stage', ['consultation', 'stimulation', 'egg_retrieval', 'fertilization', 'embryo_transfer', 'pregnancy_test', 'completed', 'cancelled']);
export const surgeryTypeEnum = pgEnum('surgery_type', ['laparoscopy', 'hysteroscopy', 'cesarean', 'natural_delivery', 'other']);
export const contentTypeEnum = pgEnum('content_type', ['article', 'video', 'faq', 'success_story', 'news', 'offer']);
export const messageStatusEnum = pgEnum('message_status', ['unread', 'read', 'replied', 'archived']);

// ===================== USERS & AUTH =====================
export const users = pgTable('users', {
  id: uuid('id').primaryKey().defaultRandom(),
  email: varchar('email', { length: 255 }).notNull().unique(),
  password: varchar('password', { length: 255 }).notNull(),
  role: userRoleEnum('role').notNull().default('patient'),
  isActive: boolean('is_active').notNull().default(true),
  emailVerified: boolean('email_verified').notNull().default(false),
  lastLoginAt: timestamp('last_login_at'),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
  deletedAt: timestamp('deleted_at'),
});

// ===================== PATIENTS =====================
export const patients = pgTable('patients', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id').references(() => users.id),
  fileNumber: varchar('file_number', { length: 50 }).unique(),
  firstNameAr: varchar('first_name_ar', { length: 100 }).notNull(),
  lastNameAr: varchar('last_name_ar', { length: 100 }).notNull(),
  firstNameEn: varchar('first_name_en', { length: 100 }),
  lastNameEn: varchar('last_name_en', { length: 100 }),
  phone: varchar('phone', { length: 20 }).notNull(),
  phoneAlt: varchar('phone_alt', { length: 20 }),
  email: varchar('email', { length: 255 }),
  dateOfBirth: date('date_of_birth'),
  nationalId: varchar('national_id', { length: 20 }),
  gender: genderEnum('gender').default('female'),
  bloodType: varchar('blood_type', { length: 5 }),
  address: text('address'),
  city: varchar('city', { length: 100 }),
  emergencyContact: varchar('emergency_contact', { length: 100 }),
  emergencyPhone: varchar('emergency_phone', { length: 20 }),
  medicalHistory: jsonb('medical_history'),
  allergies: text('allergies'),
  chronicDiseases: text('chronic_diseases'),
  currentMedications: text('current_medications'),
  notes: text('notes'),
  isVip: boolean('is_vip').default(false),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
  deletedAt: timestamp('deleted_at'),
});

// ===================== STAFF =====================
export const staff = pgTable('staff', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id').references(() => users.id).notNull(),
  branchId: uuid('branch_id').references(() => branches.id),
  firstNameAr: varchar('first_name_ar', { length: 100 }).notNull(),
  lastNameAr: varchar('last_name_ar', { length: 100 }).notNull(),
  firstNameEn: varchar('first_name_en', { length: 100 }),
  lastNameEn: varchar('last_name_en', { length: 100 }),
  title: varchar('title', { length: 100 }),
  specialization: varchar('specialization', { length: 200 }),
  phone: varchar('phone', { length: 20 }),
  bio: text('bio'),
  bioEn: text('bio_en'),
  imageUrl: varchar('image_url', { length: 500 }),
  consultationFee: decimal('consultation_fee', { precision: 10, scale: 2 }),
  isAvailable: boolean('is_available').default(true),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
  deletedAt: timestamp('deleted_at'),
});

// ===================== BRANCHES =====================
export const branches = pgTable('branches', {
  id: uuid('id').primaryKey().defaultRandom(),
  nameAr: varchar('name_ar', { length: 200 }).notNull(),
  nameEn: varchar('name_en', { length: 200 }),
  addressAr: text('address_ar').notNull(),
  addressEn: text('address_en'),
  phone: varchar('phone', { length: 20 }).notNull(),
  phoneAlt: varchar('phone_alt', { length: 20 }),
  whatsapp: varchar('whatsapp', { length: 20 }),
  email: varchar('email', { length: 255 }),
  latitude: decimal('latitude', { precision: 10, scale: 8 }),
  longitude: decimal('longitude', { precision: 11, scale: 8 }),
  googleMapsUrl: varchar('google_maps_url', { length: 500 }),
  workingHours: jsonb('working_hours'),
  isMain: boolean('is_main').default(false),
  isActive: boolean('is_active').default(true),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
  deletedAt: timestamp('deleted_at'),
});

// ===================== SERVICES =====================
export const services = pgTable('services', {
  id: uuid('id').primaryKey().defaultRandom(),
  categoryId: uuid('category_id').references(() => serviceCategories.id),
  nameAr: varchar('name_ar', { length: 200 }).notNull(),
  nameEn: varchar('name_en', { length: 200 }),
  descriptionAr: text('description_ar'),
  descriptionEn: text('description_en'),
  shortDescAr: text('short_desc_ar'),
  shortDescEn: text('short_desc_en'),
  price: decimal('price', { precision: 10, scale: 2 }),
  duration: integer('duration'), // in minutes
  icon: varchar('icon', { length: 100 }),
  imageUrl: varchar('image_url', { length: 500 }),
  isActive: boolean('is_active').default(true),
  isFeatured: boolean('is_featured').default(false),
  sortOrder: integer('sort_order').default(0),
  seoTitle: varchar('seo_title', { length: 100 }),
  seoDescription: text('seo_description'),
  seoKeywords: text('seo_keywords'),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
  deletedAt: timestamp('deleted_at'),
});

export const serviceCategories = pgTable('service_categories', {
  id: uuid('id').primaryKey().defaultRandom(),
  nameAr: varchar('name_ar', { length: 200 }).notNull(),
  nameEn: varchar('name_en', { length: 200 }),
  descriptionAr: text('description_ar'),
  descriptionEn: text('description_en'),
  icon: varchar('icon', { length: 100 }),
  imageUrl: varchar('image_url', { length: 500 }),
  slug: varchar('slug', { length: 200 }).unique(),
  sortOrder: integer('sort_order').default(0),
  isActive: boolean('is_active').default(true),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
});

// ===================== APPOINTMENTS =====================
export const appointments = pgTable('appointments', {
  id: uuid('id').primaryKey().defaultRandom(),
  patientId: uuid('patient_id').references(() => patients.id).notNull(),
  staffId: uuid('staff_id').references(() => staff.id),
  branchId: uuid('branch_id').references(() => branches.id).notNull(),
  serviceId: uuid('service_id').references(() => services.id),
  appointmentDate: date('appointment_date').notNull(),
  appointmentTime: time('appointment_time').notNull(),
  endTime: time('end_time'),
  status: appointmentStatusEnum('status').notNull().default('pending'),
  type: varchar('type', { length: 50 }), // consultation, follow-up, procedure
  notes: text('notes'),
  patientNotes: text('patient_notes'),
  cancellationReason: text('cancellation_reason'),
  reminderSent: boolean('reminder_sent').default(false),
  confirmedAt: timestamp('confirmed_at'),
  checkedInAt: timestamp('checked_in_at'),
  completedAt: timestamp('completed_at'),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
});

// ===================== MEDICAL RECORDS =====================
export const medicalRecords = pgTable('medical_records', {
  id: uuid('id').primaryKey().defaultRandom(),
  patientId: uuid('patient_id').references(() => patients.id).notNull(),
  staffId: uuid('staff_id').references(() => staff.id),
  appointmentId: uuid('appointment_id').references(() => appointments.id),
  recordType: varchar('record_type', { length: 50 }).notNull(), // consultation, lab, imaging, prescription
  title: varchar('title', { length: 200 }),
  diagnosis: text('diagnosis'),
  symptoms: text('symptoms'),
  treatment: text('treatment'),
  prescription: jsonb('prescription'),
  vitals: jsonb('vitals'),
  attachments: jsonb('attachments'),
  notes: text('notes'),
  isConfidential: boolean('is_confidential').default(false),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
});

// ===================== PREGNANCY TRACKING =====================
export const pregnancies = pgTable('pregnancies', {
  id: uuid('id').primaryKey().defaultRandom(),
  patientId: uuid('patient_id').references(() => patients.id).notNull(),
  lmpDate: date('lmp_date'), // Last Menstrual Period
  eddDate: date('edd_date'), // Expected Delivery Date
  conceptionDate: date('conception_date'),
  conceptionMethod: varchar('conception_method', { length: 50 }), // natural, ivf, icsi, iui
  ivfCycleId: uuid('ivf_cycle_id').references(() => ivfCycles.id),
  isHighRisk: boolean('is_high_risk').default(false),
  riskFactors: jsonb('risk_factors'),
  status: varchar('status', { length: 50 }).default('ongoing'), // ongoing, delivered, miscarriage, terminated
  deliveryDate: date('delivery_date'),
  deliveryType: varchar('delivery_type', { length: 50 }),
  deliveryNotes: text('delivery_notes'),
  babyGender: varchar('baby_gender', { length: 10 }),
  babyWeight: decimal('baby_weight', { precision: 5, scale: 2 }),
  notes: text('notes'),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
});

export const pregnancyFollowups = pgTable('pregnancy_followups', {
  id: uuid('id').primaryKey().defaultRandom(),
  pregnancyId: uuid('pregnancy_id').references(() => pregnancies.id).notNull(),
  staffId: uuid('staff_id').references(() => staff.id),
  followupDate: date('followup_date').notNull(),
  gestationalWeek: integer('gestational_week'),
  weight: decimal('weight', { precision: 5, scale: 2 }),
  bloodPressure: varchar('blood_pressure', { length: 20 }),
  fetalHeartRate: integer('fetal_heart_rate'),
  fundalHeight: decimal('fundal_height', { precision: 5, scale: 2 }),
  ultrasoundNotes: text('ultrasound_notes'),
  ultrasoundImages: jsonb('ultrasound_images'),
  labResults: jsonb('lab_results'),
  symptoms: text('symptoms'),
  recommendations: text('recommendations'),
  nextAppointment: date('next_appointment'),
  notes: text('notes'),
  createdAt: timestamp('created_at').notNull().defaultNow(),
});

// ===================== IVF/ICSI CYCLES =====================
export const ivfCycles = pgTable('ivf_cycles', {
  id: uuid('id').primaryKey().defaultRandom(),
  patientId: uuid('patient_id').references(() => patients.id).notNull(),
  staffId: uuid('staff_id').references(() => staff.id),
  cycleNumber: integer('cycle_number').notNull(),
  cycleType: varchar('cycle_type', { length: 20 }).notNull(), // ivf, icsi, iui
  protocol: varchar('protocol', { length: 100 }),
  startDate: date('start_date').notNull(),
  currentStage: ivfStageEnum('current_stage').default('consultation'),
  stimulationStartDate: date('stimulation_start_date'),
  eggRetrievalDate: date('egg_retrieval_date'),
  embryoTransferDate: date('embryo_transfer_date'),
  pregnancyTestDate: date('pregnancy_test_date'),
  endDate: date('end_date'),
  eggsRetrieved: integer('eggs_retrieved'),
  eggsMature: integer('eggs_mature'),
  eggsFertilized: integer('eggs_fertilized'),
  embryosFormed: integer('embryos_formed'),
  embryosTransferred: integer('embryos_transferred'),
  embryosFrozen: integer('embryos_frozen'),
  isPregnant: boolean('is_pregnant'),
  outcome: varchar('outcome', { length: 50 }),
  medications: jsonb('medications'),
  notes: text('notes'),
  totalCost: decimal('total_cost', { precision: 10, scale: 2 }),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
});

export const ivfFollowups = pgTable('ivf_followups', {
  id: uuid('id').primaryKey().defaultRandom(),
  cycleId: uuid('cycle_id').references(() => ivfCycles.id).notNull(),
  followupDate: date('followup_date').notNull(),
  dayOfCycle: integer('day_of_cycle'),
  follicleCount: integer('follicle_count'),
  follicleDetails: jsonb('follicle_details'),
  endometriumThickness: decimal('endometrium_thickness', { precision: 5, scale: 2 }),
  e2Level: decimal('e2_level', { precision: 10, scale: 2 }),
  lhLevel: decimal('lh_level', { precision: 10, scale: 2 }),
  progesteroneLevel: decimal('progesterone_level', { precision: 10, scale: 2 }),
  medications: jsonb('medications'),
  ultrasoundImages: jsonb('ultrasound_images'),
  instructions: text('instructions'),
  nextAppointment: date('next_appointment'),
  notes: text('notes'),
  createdAt: timestamp('created_at').notNull().defaultNow(),
});

export const embryos = pgTable('embryos', {
  id: uuid('id').primaryKey().defaultRandom(),
  cycleId: uuid('cycle_id').references(() => ivfCycles.id).notNull(),
  embryoNumber: integer('embryo_number').notNull(),
  quality: varchar('quality', { length: 20 }),
  grade: varchar('grade', { length: 20 }),
  cellCount: integer('cell_count'),
  fragmentationPercent: integer('fragmentation_percent'),
  status: varchar('status', { length: 50 }).default('fresh'), // fresh, frozen, transferred, discarded
  freezeDate: date('freeze_date'),
  thawDate: date('thaw_date'),
  transferDate: date('transfer_date'),
  storageLocation: varchar('storage_location', { length: 100 }),
  pgsResult: varchar('pgs_result', { length: 50 }),
  notes: text('notes'),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
});

// ===================== SURGERIES =====================
export const surgeries = pgTable('surgeries', {
  id: uuid('id').primaryKey().defaultRandom(),
  patientId: uuid('patient_id').references(() => patients.id).notNull(),
  staffId: uuid('staff_id').references(() => staff.id),
  branchId: uuid('branch_id').references(() => branches.id),
  surgeryType: surgeryTypeEnum('surgery_type').notNull(),
  surgeryName: varchar('surgery_name', { length: 200 }).notNull(),
  scheduledDate: timestamp('scheduled_date'),
  actualDate: timestamp('actual_date'),
  duration: integer('duration'), // in minutes
  anesthesiaType: varchar('anesthesia_type', { length: 100 }),
  preOpDiagnosis: text('pre_op_diagnosis'),
  postOpDiagnosis: text('post_op_diagnosis'),
  procedure: text('procedure'),
  findings: text('findings'),
  complications: text('complications'),
  status: varchar('status', { length: 50 }).default('scheduled'),
  operativeNotes: text('operative_notes'),
  attachments: jsonb('attachments'),
  totalCost: decimal('total_cost', { precision: 10, scale: 2 }),
  notes: text('notes'),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
});

// ===================== PAYMENTS & INVOICES =====================
export const invoices = pgTable('invoices', {
  id: uuid('id').primaryKey().defaultRandom(),
  invoiceNumber: varchar('invoice_number', { length: 50 }).unique().notNull(),
  patientId: uuid('patient_id').references(() => patients.id).notNull(),
  appointmentId: uuid('appointment_id').references(() => appointments.id),
  surgeryId: uuid('surgery_id').references(() => surgeries.id),
  ivfCycleId: uuid('ivf_cycle_id').references(() => ivfCycles.id),
  subtotal: decimal('subtotal', { precision: 10, scale: 2 }).notNull(),
  discount: decimal('discount', { precision: 10, scale: 2 }).default('0'),
  tax: decimal('tax', { precision: 10, scale: 2 }).default('0'),
  total: decimal('total', { precision: 10, scale: 2 }).notNull(),
  paidAmount: decimal('paid_amount', { precision: 10, scale: 2 }).default('0'),
  status: paymentStatusEnum('status').default('pending'),
  dueDate: date('due_date'),
  paidAt: timestamp('paid_at'),
  items: jsonb('items'),
  notes: text('notes'),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
});

export const payments = pgTable('payments', {
  id: uuid('id').primaryKey().defaultRandom(),
  invoiceId: uuid('invoice_id').references(() => invoices.id).notNull(),
  amount: decimal('amount', { precision: 10, scale: 2 }).notNull(),
  paymentMethod: varchar('payment_method', { length: 50 }).notNull(),
  transactionId: varchar('transaction_id', { length: 100 }),
  status: paymentStatusEnum('status').default('pending'),
  paidAt: timestamp('paid_at'),
  notes: text('notes'),
  createdAt: timestamp('created_at').notNull().defaultNow(),
});

// ===================== CONTENT MANAGEMENT =====================
export const contents = pgTable('contents', {
  id: uuid('id').primaryKey().defaultRandom(),
  type: contentTypeEnum('type').notNull(),
  titleAr: varchar('title_ar', { length: 300 }).notNull(),
  titleEn: varchar('title_en', { length: 300 }),
  slug: varchar('slug', { length: 300 }).unique(),
  contentAr: text('content_ar'),
  contentEn: text('content_en'),
  excerptAr: text('excerpt_ar'),
  excerptEn: text('excerpt_en'),
  imageUrl: varchar('image_url', { length: 500 }),
  videoUrl: varchar('video_url', { length: 500 }),
  authorId: uuid('author_id').references(() => staff.id),
  categoryId: uuid('category_id').references(() => serviceCategories.id),
  isPublished: boolean('is_published').default(false),
  isFeatured: boolean('is_featured').default(false),
  viewCount: integer('view_count').default(0),
  publishedAt: timestamp('published_at'),
  seoTitle: varchar('seo_title', { length: 100 }),
  seoDescription: text('seo_description'),
  seoKeywords: text('seo_keywords'),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
  deletedAt: timestamp('deleted_at'),
});

// ===================== REVIEWS & TESTIMONIALS =====================
export const reviews = pgTable('reviews', {
  id: uuid('id').primaryKey().defaultRandom(),
  patientId: uuid('patient_id').references(() => patients.id),
  patientName: varchar('patient_name', { length: 100 }),
  rating: integer('rating').notNull(),
  titleAr: varchar('title_ar', { length: 200 }),
  titleEn: varchar('title_en', { length: 200 }),
  contentAr: text('content_ar'),
  contentEn: text('content_en'),
  serviceId: uuid('service_id').references(() => services.id),
  isApproved: boolean('is_approved').default(false),
  isFeatured: boolean('is_featured').default(false),
  isSuccessStory: boolean('is_success_story').default(false),
  reply: text('reply'),
  repliedAt: timestamp('replied_at'),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
});

// ===================== MESSAGES & INQUIRIES =====================
export const messages = pgTable('messages', {
  id: uuid('id').primaryKey().defaultRandom(),
  name: varchar('name', { length: 100 }).notNull(),
  email: varchar('email', { length: 255 }),
  phone: varchar('phone', { length: 20 }).notNull(),
  subject: varchar('subject', { length: 200 }),
  message: text('message').notNull(),
  source: varchar('source', { length: 50 }), // website, whatsapp, phone
  status: messageStatusEnum('status').default('unread'),
  assignedTo: uuid('assigned_to').references(() => staff.id),
  reply: text('reply'),
  repliedAt: timestamp('replied_at'),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
});

// ===================== NEWSLETTER =====================
export const subscribers = pgTable('subscribers', {
  id: uuid('id').primaryKey().defaultRandom(),
  email: varchar('email', { length: 255 }).notNull().unique(),
  name: varchar('name', { length: 100 }),
  phone: varchar('phone', { length: 20 }),
  isActive: boolean('is_active').default(true),
  subscribedAt: timestamp('subscribed_at').notNull().defaultNow(),
  unsubscribedAt: timestamp('unsubscribed_at'),
});

// ===================== ACTIVITY LOGS =====================
export const activityLogs = pgTable('activity_logs', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id').references(() => users.id),
  action: varchar('action', { length: 100 }).notNull(),
  entityType: varchar('entity_type', { length: 100 }),
  entityId: uuid('entity_id'),
  oldValues: jsonb('old_values'),
  newValues: jsonb('new_values'),
  ipAddress: varchar('ip_address', { length: 50 }),
  userAgent: text('user_agent'),
  createdAt: timestamp('created_at').notNull().defaultNow(),
});

// ===================== SETTINGS =====================
export const settings = pgTable('settings', {
  id: uuid('id').primaryKey().defaultRandom(),
  key: varchar('key', { length: 100 }).notNull().unique(),
  value: text('value'),
  type: varchar('type', { length: 50 }).default('string'),
  group: varchar('group', { length: 100 }),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
});

// ===================== PERMISSIONS =====================
export const permissions = pgTable('permissions', {
  id: uuid('id').primaryKey().defaultRandom(),
  name: varchar('name', { length: 100 }).notNull().unique(), // e.g., 'view_patients', 'edit_medical_records'
  descriptionAr: text('description_ar'),
  descriptionEn: text('description_en'),
  group: varchar('group', { length: 100 }), // e.g., 'patients', 'appointments'
  createdAt: timestamp('created_at').notNull().defaultNow(),
});

export const rolePermissions = pgTable('role_permissions', {
  id: uuid('id').primaryKey().defaultRandom(),
  role: userRoleEnum('role').notNull(),
  permissionId: uuid('permission_id').references(() => permissions.id).notNull(),
  createdAt: timestamp('created_at').notNull().defaultNow(),
});

// ===================== RELATIONS =====================
export const usersRelations = relations(users, ({ one }) => ({
  patient: one(patients, { fields: [users.id], references: [patients.userId] }),
  staff: one(staff, { fields: [users.id], references: [staff.userId] }),
}));

export const patientsRelations = relations(patients, ({ one, many }) => ({
  user: one(users, { fields: [patients.userId], references: [users.id] }),
  appointments: many(appointments),
  medicalRecords: many(medicalRecords),
  pregnancies: many(pregnancies),
  ivfCycles: many(ivfCycles),
  surgeries: many(surgeries),
  invoices: many(invoices),
  reviews: many(reviews),
}));

export const staffRelations = relations(staff, ({ one, many }) => ({
  user: one(users, { fields: [staff.userId], references: [users.id] }),
  branch: one(branches, { fields: [staff.branchId], references: [branches.id] }),
  appointments: many(appointments),
  surgeries: many(surgeries),
}));

export const appointmentsRelations = relations(appointments, ({ one }) => ({
  patient: one(patients, { fields: [appointments.patientId], references: [patients.id] }),
  staff: one(staff, { fields: [appointments.staffId], references: [staff.id] }),
  branch: one(branches, { fields: [appointments.branchId], references: [branches.id] }),
  service: one(services, { fields: [appointments.serviceId], references: [services.id] }),
}));

export const servicesRelations = relations(services, ({ one }) => ({
  category: one(serviceCategories, { fields: [services.categoryId], references: [serviceCategories.id] }),
}));

export const ivfCyclesRelations = relations(ivfCycles, ({ one, many }) => ({
  patient: one(patients, { fields: [ivfCycles.patientId], references: [patients.id] }),
  staff: one(staff, { fields: [ivfCycles.staffId], references: [staff.id] }),
  followups: many(ivfFollowups),
  embryos: many(embryos),
}));
